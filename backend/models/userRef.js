'use strict';

const { Schema } = require('mongoose');

/**
 * user_ref (embedded): snapshot of a user at the time of the action.
 * Used by requests.createdBy and requests.assignedReviewer.
 */
const UserRefSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    name: { type: String, required: true, trim: true }, // copy of users.name
  },
  { _id: false }
);

module.exports = UserRefSchema;
