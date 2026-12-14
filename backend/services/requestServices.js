'use strict';

const mongoose = require('mongoose');
const {
    Request,
    User,
    Counter,
    WorkflowConfig,
    AuditLog,
    constants: { CATEGORIES, PRIORITIES, ACTIVE_STATUSES }
} = require('../models');

/**
 * Helper: Pick the active REVIEWER with the lowest current PENDING workload
 */
const assignLeastLoadedReviewer = async () => {
    const reviewers = await User.find({ role: 'REVIEWER', active: true }).select('_id name');

    if (!reviewers.length) {
        const err = new Error('No active reviewers available to assign this request');
        err.statusCode = 409;
        throw err;
    }

    // Count active PENDING requests per reviewer
    const workloadCounts = await Request.aggregate([
        { $match: { status: 'PENDING', deleted: false, 'assignedReviewer.userId': { $ne: null } } },
        { $group: { _id: '$assignedReviewer.userId', count: { $sum: 1 } } }
    ]);

    const countMap = new Map(workloadCounts.map((item) => [item._id.toString(), item.count]));

    // Sort reviewers ascending by active request count
    reviewers.sort((a, b) => (countMap.get(a._id.toString()) || 0) - (countMap.get(b._id.toString()) || 0));

    return {
        userId: reviewers[0]._id,
        name: reviewers[0].name
    };
};

/**
 * 1. Create a new Approval Request (Starts in DRAFT state)
 */
const createRequest = async (data, currentUser) => {
    const { title, description, category = 'GENERAL', priority = 'MEDIUM' } = data;

    if (!title || !description) {
        const err = new Error('Title and description are required');
        err.statusCode = 400;
        throw err;
    }

    if (!CATEGORIES.includes(category)) {
        const err = new Error(`Invalid category. Allowed: ${CATEGORIES.join(', ')}`);
        err.statusCode = 400;
        throw err;
    }

    if (!PRIORITIES.includes(priority)) {
        const err = new Error(`Invalid priority. Allowed: ${PRIORITIES.join(', ')}`);
        err.statusCode = 400;
        throw err;
    }

    const requestNo = await Counter.nextRequestNo();

    const newRequest = new Request({
        requestNo,
        title,
        description,
        category,
        priority,
        status: 'DRAFT',
        createdBy: {
            userId: currentUser._id,
            name: currentUser.name
        }
    });

    newRequest.addHistory({
        action: 'CREATED',
        fromStatus: null,
        toStatus: 'DRAFT',
        performedBy: { userId: currentUser._id, name: currentUser.name, role: currentUser.role },
        remarks: 'Request created as draft'
    });

    await newRequest.save();

    await AuditLog.create({
        action: 'REQUEST_CREATED',
        actor: { userId: currentUser._id, email: currentUser.email, role: currentUser.role },
        entityType: 'REQUEST',
        entityId: newRequest.requestNo,
        details: { title: newRequest.title, category, priority }
    });

    return newRequest;
};

/**
 * 2. Update a DRAFT Request (Allowed ONLY for owner while status === 'DRAFT')
 */
const updateDraftRequest = async (requestId, updates, currentUser) => {
    const request = await Request.findById(requestId).notDeleted();

    if (!request) {
        const err = new Error('Request not found');
        err.statusCode = 404;
        throw err;
    }

    // Only the creator can edit their draft
    if (request.createdBy.userId.toString() !== currentUser._id.toString()) {
        const err = new Error('Access denied: You can only edit your own requests');
        err.statusCode = 403;
        throw err;
    }

    // Section 09 Rule: Editing allowed ONLY in DRAFT state
    if (request.status !== 'DRAFT') {
        const err = new Error(`Cannot edit request in '${request.status}' state. Requests are locked after submission.`);
        err.statusCode = 400;
        throw err;
    }

    const { title, description, category, priority } = updates;

    if (category && !CATEGORIES.includes(category)) {
        const err = new Error(`Invalid category. Allowed: ${CATEGORIES.join(', ')}`);
        err.statusCode = 400;
        throw err;
    }

    if (priority && !PRIORITIES.includes(priority)) {
        const err = new Error(`Invalid priority. Allowed: ${PRIORITIES.join(', ')}`);
        err.statusCode = 400;
        throw err;
    }

    if (title !== undefined) request.title = title;
    if (description !== undefined) request.description = description;
    if (category !== undefined) request.category = category;
    if (priority !== undefined) request.priority = priority;

    request.addHistory({
        action: 'EDITED',
        fromStatus: 'DRAFT',
        toStatus: 'DRAFT',
        performedBy: { userId: currentUser._id, name: currentUser.name, role: currentUser.role },
        remarks: 'Draft details updated'
    });

    await request.save();

    await AuditLog.create({
        action: 'REQUEST_EDITED',
        actor: { userId: currentUser._id, email: currentUser.email, role: currentUser.role },
        entityType: 'REQUEST',
        entityId: request.requestNo
    });

    return request;
};

/**
 * 3. Submit Request (Transition: DRAFT -> PENDING + Reviewer Assignment + SLA Start)
 */
const submitRequest = async (requestId, currentUser) => {
    const request = await Request.findById(requestId).notDeleted();

    if (!request) {
        const err = new Error('Request not found');
        err.statusCode = 404;
        throw err;
    }

    if (request.createdBy.userId.toString() !== currentUser._id.toString()) {
        const err = new Error('Access denied: Only the request owner can submit it');
        err.statusCode = 403;
        throw err;
    }

    if (request.status !== 'DRAFT') {
        const err = new Error(`Invalid transition: Cannot submit a request from '${request.status}' state`);
        err.statusCode = 400;
        throw err;
    }

    // Fetch singleton workflow rules
    const config = await WorkflowConfig.getConfig();

    // Enforce Business Rule: Check max active requests per user (PENDING + ESCALATED)
    const activeCount = await Request.countDocuments({
        'createdBy.userId': currentUser._id,
        status: { $in: ACTIVE_STATUSES },
        deleted: false
    });

    if (activeCount >= config.maxActiveRequestsPerUser) {
        const err = new Error(
            `Active request limit reached (${config.maxActiveRequestsPerUser}). Wait for existing requests to resolve.`
        );
        err.statusCode = 400;
        throw err;
    }

    // Auto-assign least-loaded active reviewer
    const reviewer = await assignLeastLoadedReviewer();

    // Calculate SLA deadline from server timestamp
    const now = new Date();
    const slaHours = config.slaHours[request.priority] || config.slaHours.MEDIUM;
    const dueAt = new Date(now.getTime() + slaHours * 60 * 60 * 1000);

    request.status = 'PENDING';
    request.assignedReviewer = reviewer;
    request.submittedAt = now;
    request.sla = {
        dueAt,
        breached: false,
        breachedAt: null
    };

    request.addHistory({
        action: 'SUBMITTED',
        fromStatus: 'DRAFT',
        toStatus: 'PENDING',
        performedBy: { userId: currentUser._id, name: currentUser.name, role: currentUser.role },
        remarks: `Submitted and assigned to reviewer ${reviewer.name}`
    });

    await request.save();

    // Atomically increment user's activeRequestCount
    await User.findByIdAndUpdate(currentUser._id, { $inc: { activeRequestCount: 1 } });

    await AuditLog.create({
        action: 'REQUEST_SUBMITTED',
        actor: { userId: currentUser._id, email: currentUser.email, role: currentUser.role },
        entityType: 'REQUEST',
        entityId: request.requestNo,
        details: {
            assignedReviewer: reviewer,
            slaDueAt: dueAt
        }
    });

    return request;
};

/**
 * 4. Admin Manual Reviewer Reassignment (For PENDING or ESCALATED requests)
 */
const reassignReviewer = async (requestId, newReviewerId, currentUser) => {
    if (!mongoose.Types.ObjectId.isValid(newReviewerId)) {
        const err = new Error('Invalid reviewer ID');
        err.statusCode = 400;
        throw err;
    }

    const request = await Request.findById(requestId).notDeleted();
    if (!request) {
        const err = new Error('Request not found');
        err.statusCode = 404;
        throw err;
    }

    if (!ACTIVE_STATUSES.includes(request.status)) {
        const err = new Error(`Cannot reassign reviewer when request is in '${request.status}' state`);
        err.statusCode = 400;
        throw err;
    }

    const reviewer = await User.findOne({ _id: newReviewerId, role: 'REVIEWER', active: true });
    if (!reviewer) {
        const err = new Error('Target user is not an active REVIEWER');
        err.statusCode = 404;
        throw err;
    }

    const previousReviewer = request.assignedReviewer;
    request.assignedReviewer = { userId: reviewer._id, name: reviewer.name };

    request.addHistory({
        action: 'REVIEWER_REASSIGNED',
        fromStatus: request.status,
        toStatus: request.status,
        performedBy: { userId: currentUser._id, name: currentUser.name, role: currentUser.role },
        remarks: `Reassigned from ${previousReviewer?.name || 'Unassigned'} to ${reviewer.name}`
    });

    await request.save();

    await AuditLog.create({
        action: 'REVIEWER_REASSIGNED',
        actor: { userId: currentUser._id, email: currentUser.email, role: currentUser.role },
        entityType: 'REQUEST',
        entityId: request.requestNo,
        details: { from: previousReviewer, to: request.assignedReviewer }
    });

    return request;
};

/**
 * 5. Role-Filtered Request Listing
 * - USER sees only their own requests
 * - REVIEWER sees requests assigned to them
 * - ADMIN sees all requests across the system
 */
const getRequests = async (queryFilters, currentUser) => {
    const filter = { deleted: false };

    if (queryFilters.status) {

        filter.status = queryFilters.status.toUpperCase();
    }
    if (currentUser.role === 'USER') {
        filter['createdBy.userId'] = currentUser._id;
    } else if (currentUser.role === 'REVIEWER') {
        filter['assignedReviewer.userId'] = currentUser._id;
    }
    // ADMIN has no user filter -> sees system-wide requests
    return await Request.find(filter).sort({ createdAt: -1 });
};
/**
• 
    6. Get Single Request by ID (Enforces role visibility)
*/
const getRequestById = async (requestId, currentUser) => {
    const request = await Request.findById(requestId).notDeleted();
    if (!request) {
        const err = new Error('Request not found');
        err.statusCode = 404;
        throw err;
    } const isOwner = request.createdBy.userId.toString() === currentUser._id.toString();
    const isAssignedReviewer =
        request.assignedReviewer && request.assignedReviewer.userId.toString() === currentUser._id.toString();
    const isAdmin = currentUser.role === 'ADMIN'; if (!isOwner && !isAssignedReviewer && !isAdmin) {
        const err = new Error('Access denied: You are not authorized to view this request');
        err.statusCode = 403;
        throw err;
    } return request;
};
module.exports = {
    createRequest,
    updateDraftRequest,
    submitRequest,
    reassignReviewer,
    getRequests,
    getRequestById
};