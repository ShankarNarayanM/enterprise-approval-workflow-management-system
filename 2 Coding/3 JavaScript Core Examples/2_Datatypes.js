/*
 * Topic: Datatypes
 * Core idea: JavaScript has 7 primitive types (string, number, bigint,
 * boolean, undefined, null, symbol) plus ONE reference type: object
 * (arrays, functions, dates are all objects). There is a single number
 * type - a 64-bit float - so there is no int/long/double split like Java.
 */

const count = 25;                       // number (integers are floats too)
const price = 99.99;                    // number
const big = 9007199254740993n;          // bigint - arbitrary precision integer
const name = "Dinesh";                  // string
const isActive = true;                  // boolean
let notAssigned;                        // undefined - declared, no value yet
const empty = null;                     // null - intentional "no value"
const id = Symbol("id");                // symbol - always unique

// typeof | operator | Params: value | Returns: string | O(1)
console.log(typeof count, typeof big, typeof name, typeof isActive);
console.log(typeof notAssigned, typeof id);
console.log(typeof empty);              // "object" - a famous historical bug
console.log(typeof [1, 2], typeof {}, typeof function () {});

// Array.isArray(value) | Array (static) | Params: value (Required) | Returns: boolean | O(1)
console.log(Array.isArray([1, 2]));

// Number limits - integers are only exact up to 2^53 - 1
console.log(Number.MAX_SAFE_INTEGER);
console.log(Number.MAX_SAFE_INTEGER + 2);   // precision lost
console.log(big + 2n);                      // bigint stays exact

// Floating point surprise - same as Java's double
console.log(0.1 + 0.2);                     // 0.30000000000000004
console.log((0.1 + 0.2).toFixed(2));        // "0.30"

// Special number values
console.log(10 / 0, -10 / 0, 0 / 0);        // Infinity -Infinity NaN
console.log(Number.isNaN(0 / 0));

// Type conversion (explicit)
console.log(Number("42"), parseInt("42px"), parseFloat("3.14abc"));
console.log(String(100), (100).toString(), Boolean(0), Boolean("hi"));

// Type coercion (implicit) - why === is preferred over ==
console.log("5" + 2);    // "52" - + with a string concatenates
console.log("5" - 2);    // 3    - other math operators convert to number
console.log(true + 1);   // 2

// Primitives are immutable and copied by value; objects are copied by reference
const original = { score: 10 };
const ref = original;
ref.score = 99;
console.log(original.score);    // 99 - both names point to the same object
