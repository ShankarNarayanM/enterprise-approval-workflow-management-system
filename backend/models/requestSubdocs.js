'use strict';

const { Schema } = require('mongoose');
const { ROLES, DECISION_OUTCOMES, STATUSES } = require('../constants');

/** request_sla (embedded, 1:1) — dueAt = submittedAt + slaHours */
const RequestSlaSchema = new Schema(
  {
    dueAt: { type: Date, required: true },
    breached: { type: Boolean, default: false },
    breachedAt: { type: Date, default: null },
  },
  { _id: false }
);

/** request_decision (embedded, 1:1) — null until decided */
const RequestDecisionSchema = new Schema(
  {
    outcome: { type: String, enum: DECISION_OUTCOMES, required: true },
    by: {
      userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
      name: { type: String, required: true, trim: true },
      role: { type: String, enum: ROLES, required: true },
    },
    reason: { type: String, trim: true, default: null },
    at: { type: Date, required: true, default: Date.now },
  },
  { _id: false }
);

/** request_history_entry (embedded array, 1:M) */
const RequestHistoryEntrySchema = new Schema(
  {
    action: { type: String, required: true, trim: true }, // CREATED, SUBMITTED, APPROVED ...
    fromStatus: { type: String, enum: [...STATUSES, null], default: null },
    toStatus: { type: String, enum: STATUSES, required: true },
    performedBy: {
      userId: { type: Schema.Types.ObjectId, ref: 'User', default: null }, // null for SYSTEM
      name: { type: String, required: true, trim: true },
      role: { type: String, enum: [...ROLES, 'SYSTEM'], default: null },
    },
    remarks: { type: String, trim: true, default: null },
    at: { type: Date, required: true, default: Date.now },
  },
  { _id: false }
);

module.exports = { RequestSlaSchema, RequestDecisionSchema, RequestHistoryEntrySchema };
