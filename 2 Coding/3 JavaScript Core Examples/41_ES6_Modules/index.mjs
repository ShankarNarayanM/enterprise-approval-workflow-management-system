/*
 * index.mjs - a "barrel" file that re-exports from other modules so
 * callers can import everything from one place.
 */

export * from "./mathUtils.mjs";
export { default as Student, PASS_MARK } from "./Student.mjs";
