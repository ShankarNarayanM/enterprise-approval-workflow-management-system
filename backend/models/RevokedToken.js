'use strict';

const { Schema, model } = require('mongoose');

const RevokedTokenSchema = new Schema(
  {
    jti: { type: String, required: true, unique: true, trim: true }, // JWT id
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    revokedAt: { type: Date, required: true, default: Date.now },
    // Set to the token's own "exp" so the row disappears when the token would expire anyway
    expiresAt: { type: Date, required: true },
  },
  {
    collection: 'revoked_tokens',
    timestamps: false,
    versionKey: false,
  }
);

// TTL index: MongoDB deletes the document once expiresAt is reached
RevokedTokenSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

module.exports = model('RevokedToken', RevokedTokenSchema);
