'use strict';

const { Schema, model } = require('mongoose');

const CounterSchema = new Schema(
  {
    _id: { type: String, required: true }, // e.g. "requestNo-2026"
    seq: { type: Number, required: true, default: 0 }, // last number used
  },
  {
    collection: 'counters',
    versionKey: false,
    timestamps: false,
  }
);

/**
 * Atomically increments the yearly counter and returns e.g. "REQ-2026-000001".
 * Pass { session } to run inside a transaction.
 */
CounterSchema.statics.nextRequestNo = async function (year = new Date().getFullYear(), options = {}) {
  const doc = await this.findOneAndUpdate(
    { _id: `requestNo-${year}` },
    { $inc: { seq: 1 } },
    { new: true, upsert: true, setDefaultsOnInsert: true, session: options.session }
  );
  return `REQ-${year}-${String(doc.seq).padStart(6, '0')}`;
};

module.exports = model('Counter', CounterSchema);
