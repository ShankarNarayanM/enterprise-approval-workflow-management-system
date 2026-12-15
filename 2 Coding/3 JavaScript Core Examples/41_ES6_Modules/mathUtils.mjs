/*
 * mathUtils.mjs - a module with NAMED exports.
 * Everything in a module is private unless it is exported.
 */

export const PI = 3.14159;

export function add(a, b) {
    return a + b;
}

export const multiply = (a, b) => a * b;

// Not exported - private to this file
function square(x) {
    return x * x;
}

// Export a list at the bottom, optionally renamed
const circleArea = r => PI * square(r);
export { circleArea, square as sq };
