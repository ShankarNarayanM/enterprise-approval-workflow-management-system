'use strict';

const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/authMiddleware');
const {
    createRequestController,
    updateDraftController,
    submitRequestController,
    reassignReviewerController,
    getRequestsController,
    getRequestByIdController
} = require('../controller/requestController');

// All request endpoints require authentication
router.use(protect);

// USER routes: Create draft, edit draft, and submit request
router.post('/', authorize('USER'), createRequestController);
router.patch('/:id', authorize('USER'), updateDraftController);
router.post('/:id/submit', authorize('USER'), submitRequestController);

// ADMIN route: Reassign reviewer on active requests
router.patch('/:id/assign', authorize('ADMIN'), reassignReviewerController);

// Role-filtered retrieval routes (USER, REVIEWER, ADMIN)
router.get('/', authorize('USER', 'REVIEWER', 'ADMIN'), getRequestsController);
router.get('/:id', authorize('USER', 'REVIEWER', 'ADMIN'), getRequestByIdController);

module.exports = router;
