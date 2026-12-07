'use strict';

const { Schema, model } = require('mongoose');
const { ROLES, AUDIT_ENTITY_TYPES } = require('./constants');

const AuditLogSchema = new Schema(
  {
    action: { type: String, required: true, trim: true }, // REQUEST_APPROVED, LOGIN_SUCCESS ...
    actor: {
      userId: { type: Schema.Types.ObjectId, ref: 'User', default: null },
      email: { type: String, lowercase: true, trim: true, default: null },
      role: { type: String, enum: ROLES, default: null },
    },
    entityType: { type: String, enum: AUDIT_ENTITY_TYPES, required: true },
    entityId: { type: String, required: true, trim: true }, // requestNo, user id or "WORKFLOW"
    details: { type: Schema.Types.Mixed, default: {} }, // free-form
    at: { type: Date, required: true, default: Date.now },
  },
  {
    collection: 'audit_logs',
    timestamps: false, // append-only: only "at"
    versionKey: false,
  }
);

AuditLogSchema.index({ entityType: 1, entityId: 1, at: -1 });
AuditLogSchema.index({ 'actor.userId': 1, at: -1 });
AuditLogSchema.index({ action: 1, at: -1 });

// Audit logs are append-only
const blocked = function (next) {
  next(new Error('audit_logs are immutable: updates and deletes are not allowed'));
};
['updateOne', 'updateMany', 'findOneAndUpdate', 'findOneAndReplace', 'replaceOne',
 'deleteOne', 'deleteMany', 'findOneAndDelete'].forEach((op) => AuditLogSchema.pre(op, blocked));

module.exports = model('AuditLog', AuditLogSchema);
