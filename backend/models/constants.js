'use strict';

const ROLES = Object.freeze(['USER', 'REVIEWER', 'ADMIN']);

const CATEGORIES = Object.freeze(['FINANCE', 'IT', 'HR', 'PROCUREMENT', 'GENERAL']);

const PRIORITIES = Object.freeze(['LOW', 'MEDIUM', 'HIGH', 'CRITICAL']);

// ASSUMPTION: the diagram shows "DRAFT ... CLOSED". The full list below is inferred
// from the other fields (activeRequestCount = PENDING + ESCALATED, decision = APPROVED/REJECTED).
// Adjust if your workflow has additional states.
const STATUSES = Object.freeze([
  'DRAFT',
  'PENDING',
  'ESCALATED',
  'APPROVED',
  'REJECTED',
  'CLOSED',
]);

// Statuses that count towards users.activeRequestCount
const ACTIVE_STATUSES = Object.freeze(['PENDING', 'ESCALATED']);

const DECISION_OUTCOMES = Object.freeze(['APPROVED', 'REJECTED']);

const AUDIT_ENTITY_TYPES = Object.freeze(['USER', 'REQUEST', 'CONFIG', 'AUTH']);

// history[].performedBy.userId is null when the actor is the system (scheduler)
const SYSTEM_ACTOR_NAME = 'SYSTEM';

const WORKFLOW_CONFIG_ID = 'WORKFLOW';

module.exports = {
  ROLES,
  CATEGORIES,
  PRIORITIES,
  STATUSES,
  ACTIVE_STATUSES,
  DECISION_OUTCOMES,
  AUDIT_ENTITY_TYPES,
  SYSTEM_ACTOR_NAME,
  WORKFLOW_CONFIG_ID,
};
