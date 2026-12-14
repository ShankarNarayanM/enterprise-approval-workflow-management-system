'use strict';

const requestServices = require('../services/requestServices');

const createRequestController = async (req, res, next) => {
    try {
        const request = await requestServices.createRequest(req.body, req.user);
        return res.status(201).json({
            message: 'Approval request created in DRAFT state',
            request
        });
    } catch (error) {
        next(error);
    }
};

const updateDraftController = async (req, res, next) => {
    try {
        const request = await requestServices.updateDraftRequest(req.params.id, req.body, req.user);
        return res.status(200).json({
            message: 'Draft request updated successfully',
            request
        });
    } catch (error) {
        next(error);
    }
};

const submitRequestController = async (req, res, next) => {
    try {
        const request = await requestServices.submitRequest(req.params.id, req.user);
        return res.status(200).json({
            message: 'Request submitted and assigned to reviewer',
            request
        });
    } catch (error) {
        next(error);
    }
};

const reassignReviewerController = async (req, res, next) => {
    try {
        const { reviewerId } = req.body;
        const request = await requestServices.reassignReviewer(req.params.id, reviewerId, req.user);
        return res.status(200).json({
            message: 'Reviewer reassigned successfully',
            request
        });
    } catch (error) {
        next(error);
    }
};

const getRequestsController = async (req, res, next) => {
    try {
        const requests = await requestServices.getRequests(req.query, req.user);
        return res.status(200).json({
            count: requests.length,
            requests
        });
    } catch (error) {
        next(error);
    }
};

const getRequestByIdController = async (req, res, next) => {
    try {
        const request = await requestServices.getRequestById(req.params.id, req.user);
        return res.status(200).json({ request });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    createRequestController,
    updateDraftController,
    submitRequestController,
    reassignReviewerController,
    getRequestsController,
    getRequestByIdController
};