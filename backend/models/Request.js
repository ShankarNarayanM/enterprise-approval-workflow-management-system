'use strict';

const { Schema, model } = require('mongoose');
const { CATEGORIES, PRIORITIES, STATUSES } = require('./constants');
const UserRefSchema = require('./schemas/userRef');
const {
  RequestSlaSchema,
  RequestDecisionSchema,
  RequestHistoryEntrySchema,
} = require('./schemas/requestSubdocs');

const RequestSchema = new Schema(
  {
    requestNo: { type: String, required: true, unique: true, trim: true }, // REQ-2026-000001
    title: { type: String, required: true, trim: true, maxlength: 200 },
    description: { type: String, required: true, trim: true },
    category: { type: String, enum: CATEGORIES, required: true, default: 'GENERAL' },
    priority: { type: String, enum: PRIORITIES, required: true, default: 'MEDIUM' },
    status: { type: String, enum: STATUSES, required: true, default: 'DRAFT' },

    createdBy: { type: UserRefSchema, required: true },
    assignedReviewer: { type: UserRefSchema, default: null }, // null for DRAFT

    submittedAt: { type: Date, default: null },
    sla: { type: RequestSlaSchema, default: null }, // set at SUBMIT (slaHours copied from config)
    escalatedAt: { type: Date, default: null },
    decision: { type: RequestDecisionSchema, default: null }, // null until decided
    closedAt: { type: Date, default: null },

    archived: { type: Boolean, default: false },
    archivedAt: { type: Date, default: null },

    deleted: { type: Boolean, default: false }, // soft delete
    deletedAt: { type: Date, default: null },

    history: { type: [RequestHistoryEntrySchema], default: [] },
  },
  {
    collection: 'requests',
    timestamps: true,
    versionKey: 'version',
    optimisticConcurrency: true,
  }
);

// "My requests" list
RequestSchema.index({ 'createdBy.userId': 1, status: 1, createdAt: -1 });
// Reviewer inbox
RequestSchema.index({ 'assignedReviewer.userId': 1, status: 1 });
// Escalation / SLA scheduler: find PENDING requests that are past due
RequestSchema.index({ status: 1, 'sla.dueAt': 1 });
// Auto-close / archive jobs
RequestSchema.index({ status: 1, closedAt: 1 });
RequestSchema.index({ archived: 1, deleted: 1 });

// Query helper: Request.find().notDeleted()
RequestSchema.query.notDeleted = function () {
  return this.where({ deleted: false });
};

// Convenience: append a history entry
RequestSchema.methods.addHistory = function ({ action, fromStatus = null, toStatus, performedBy, remarks = null }) {
  this.history.push({ action, fromStatus, toStatus, performedBy, remarks, at: new Date() });
};

module.exports = model('Request', RequestSchema);
