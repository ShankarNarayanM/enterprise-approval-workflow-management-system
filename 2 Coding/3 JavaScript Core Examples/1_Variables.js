/*
 * Topic: Variables
 * Core idea: JavaScript is dynamically typed - a variable has no fixed type,
 * the VALUE does. What you choose is the binding keyword: const (can't be
 * reassigned), let (block-scoped, reassignable) and the legacy var
 * (function-scoped, hoisted). Default to const, use let when you must reassign.
 */

// Module-level constant - UPPER_SNAKE_CASE by convention for fixed values
const TAX_RATE = 0.18;

const name = "Dinesh";
const age = 28;
const salary = 55000.75;
console.log(name, age, salary);

// Multiple declaration on one line
let x = 10, y = 20, z = 30;
console.log(x, y, z);

// Chained assignment
let a, b, c;
a = b = c = 100;
console.log(a, b, c);

// Dynamic typing - the same let binding can hold any type over time
let value = 42;
value = "now a string";
console.log(typeof value);

// const prevents REASSIGNMENT, not MUTATION of objects/arrays
const marks = [90, 80];
marks.push(70);          // allowed - the array itself is mutable
// marks = [];           // TypeError: Assignment to constant variable
console.log(marks);

// Primitives copy by value
let primitiveCopy = age;
primitiveCopy = 99;
console.log("age stays unchanged:", age);

// Using a constant
const price = 1000;
console.log("Price with tax:", price + price * TAX_RATE);

// camelCase is JavaScript's naming convention
const studentName = "John";
console.log(studentName);

// Swapping - destructuring swap, no temp variable needed
let first = 10, second = 20;
[first, second] = [second, first];
console.log("After swap:", first, second);

// Scope - let/const are block-scoped, var leaks out of the block
{
    let blockScoped = "Only visible in this block";
    var functionScoped = "Visible outside the block too";
    console.log(blockScoped);
}
console.log(functionScoped);
// console.log(blockScoped); // ReferenceError

// Hoisting - var is hoisted as undefined; let/const sit in the "temporal dead zone"
console.log(hoisted);    // undefined, not an error
var hoisted = "assigned later";
