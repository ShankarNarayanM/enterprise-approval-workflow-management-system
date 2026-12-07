'use strict';

const { Schema, model } = require('mongoose');
const { WORKFLOW_CONFIG_ID } = require('./constants');

// ASSUMPTION: the diagram gives SLA hours only. The other defaults are placeholders —
// change them to your business rules.
const DEFAULTS = Object.freeze({
  slaHours: { CRITICAL: 8, HIGH: 24, MEDIUM: 48, LOW: 72 },
  maxActiveRequestsPerUser: 5,
  autoCloseAfterDays: 7,
  archiveAfterDays: 90,
  escalationCheckMinutes: 15,
});

const hours = (def) => ({ type: Number, required: true, min: 1, default: def });

const WorkflowConfigSchema = new Schema(
  {
    _id: { type: String, default: WORKFLOW_CONFIG_ID }, // singleton document: "WORKFLOW"
    slaHours: {
      CRITICAL: hours(DEFAULTS.slaHours.CRITICAL),
      HIGH: hours(DEFAULTS.slaHours.HIGH),
      MEDIUM: hours(DEFAULTS.slaHours.MEDIUM),
      LOW: hours(DEFAULTS.slaHours.LOW),
    },
    maxActiveRequestsPerUser: { type: Number, required: true, min: 1, default: DEFAULTS.maxActiveRequestsPerUser },
    autoCloseAfterDays: { type: Number, required: true, min: 1, default: DEFAULTS.autoCloseAfterDays },
    archiveAfterDays: { type: Number, required: true, min: 1, default: DEFAULTS.archiveAfterDays },
    escalationCheckMinutes: { type: Number, required: true, min: 1, default: DEFAULTS.escalationCheckMinutes },
    updatedBy: {
      userId: { type: Schema.Types.ObjectId, ref: 'User', default: null },
      name: { type: String, trim: true, default: null },
    },
  },
  {
    collection: 'workflow_config',
    timestamps: { createdAt: false, updatedAt: true }, // diagram shows updatedAt only
    versionKey: 'version',
    optimisticConcurrency: true,
  }
);

/** Returns the singleton config, creating it with defaults on first use. */
WorkflowConfigSchema.statics.getConfig = async function () {
  let cfg = await this.findById(WORKFLOW_CONFIG_ID);
  if (cfg) return cfg;
  try {
    cfg = await this.create({ _id: WORKFLOW_CONFIG_ID });
  } catch (err) {
    if (err && err.code === 11000) cfg = await this.findById(WORKFLOW_CONFIG_ID); // race: another instance created it
    else throw err;
  }
  return cfg;
};

const WorkflowConfig = model('WorkflowConfig', WorkflowConfigSchema);
WorkflowConfig.DEFAULTS = DEFAULTS;

module.exports = WorkflowConfig;
