'use strict';

const { Schema, model } = require('mongoose');
const { ROLES } = require('./constants');

const UserSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    email: {
      type: String,
      required: true,
      unique: true, // UK
      lowercase: true, // stored lowercase
      trim: true,
    },
    // BCrypt hash — never returned in queries or JSON
    passwordHash: { type: String, required: true, select: false },
    role: { type: String, enum: ROLES, default: 'USER', required: true },
    active: { type: Boolean, default: true },
    // Number of the user's requests in PENDING + ESCALATED (compared against
    // workflow_config.maxActiveRequestsPerUser). Maintain with atomic $inc.
    activeRequestCount: { type: Number, default: 0, min: 0 },
    lastLoginAt: { type: Date, default: null },
  },
  {
    collection: 'users',
    timestamps: true, // createdAt, updatedAt
    versionKey: 'version', // "version" field in the diagram
    optimisticConcurrency: true,
    toJSON: {
      transform(_doc, ret) {
        delete ret.passwordHash;
        return ret;
      },
    },
    toObject: {
      transform(_doc, ret) {
        delete ret.passwordHash;
        return ret;
      },
    },
  }
);

// Common lookups: reviewer assignment picks active REVIEWERs
UserSchema.index({ role: 1, active: 1 });

module.exports = model('User', UserSchema);
