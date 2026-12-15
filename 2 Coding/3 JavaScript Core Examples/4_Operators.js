/*
 * Topic: Operators
 * Core idea: most operators look like Java's, but JavaScript's loose typing
 * adds traps and tools Java doesn't have: == vs ===, truthy/falsy logic
 * with || and &&, and the modern null-safe operators ?? and ?.
 */

const a = 17, b = 5;

// Arithmetic - / is always floating-point division (no integer division)
console.log(a + b, a - b, a * b, a / b, a % b);
console.log(Math.trunc(a / b));   // integer division the explicit way
console.log(a ** 2);               // exponent operator

// Increment / decrement - prefix vs postfix
let counter = 5;
console.log(counter++);  // 5, then becomes 6
console.log(++counter);  // 7

// Compound assignment
let total = 100;
total += 50; total -= 20; total *= 2;
console.log(total);

// Comparison - ALWAYS prefer === (strict: type + value)
console.log(5 == "5");    // true  - loose, converts types first
console.log(5 === "5");   // false - strict
console.log(null == undefined, null === undefined);
console.log(NaN === NaN, Number.isNaN(NaN));   // NaN is never equal to itself

// Logical operators return one of the OPERANDS, not just true/false
console.log("" || "default");    // "default" - || picks the first truthy value
console.log("Dinesh" && "ok");   // "ok"      - && picks the first falsy or the last value
console.log(!0, !!"text");        // !! converts any value to boolean

// Nullish coalescing ?? - falls back ONLY on null/undefined (not 0 or "")
const quantity = 0;
console.log(quantity || 10);   // 10 - wrong if 0 is a valid value
console.log(quantity ?? 10);   // 0  - correct

// Optional chaining ?. - stops and returns undefined instead of throwing
const user = { profile: { city: "Chennai" } };
console.log(user.profile?.city, user.address?.city);
console.log(user.getName?.());   // safe method call

// Logical assignment
const config = { retries: null };
config.retries ??= 3;
config.debug ||= false;
console.log(config);

// Ternary
console.log(a > b ? "a is bigger" : "b is bigger");

// Bitwise - operands are converted to 32-bit integers
console.log(a & b, a | b, a ^ b, ~a, a << 1, a >> 1);

// Spread ... - expands an iterable into individual elements
const nums = [3, 9, 1];
console.log(Math.max(...nums));

// typeof / instanceof / in
console.log(typeof a, [] instanceof Array, "profile" in user);
