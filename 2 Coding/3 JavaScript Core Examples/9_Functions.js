/*
 * Topic: Functions
 * Core idea: functions are first-class VALUES - they can be stored in
 * variables, passed as arguments, and returned from other functions. There
 * is no method overloading: the last definition wins, and you handle
 * variations with default and rest parameters instead.
 */

// Function declaration - hoisted, so it can be called before it is defined
console.log(add(2, 3));
function add(a, b) {
    return a + b;
}

// Function expression - not hoisted
const multiply = function (a, b) {
    return a * b;
};
console.log(multiply(4, 5));

// No return statement -> returns undefined
function greet(name) {
    console.log("Hello " + name);
}
console.log(greet("Dinesh"));

// Default parameters
function power(base, exponent = 2) {
    return base ** exponent;
}
console.log(power(5), power(2, 10));

// Missing arguments become undefined; extra ones are ignored
function show(a, b) {
    console.log(a, b);
}
show(1);
show(1, 2, 3);

// Rest parameters - collect any number of arguments into an array
function sumAll(...nums) {
    return nums.reduce((total, n) => total + n, 0);
}
console.log(sumAll(1, 2, 3, 4));

// Returning multiple values - return an object (or array) and destructure it
function minMax(arr) {
    return { min: Math.min(...arr), max: Math.max(...arr) };
}
const { min, max } = minMax([4, 9, 1]);
console.log(min, max);

// Named arguments via object destructuring
function createUser({ name, role = "student", active = true }) {
    return `${name} (${role}) active=${active}`;
}
console.log(createUser({ name: "Asha", active: false }));

// Functions as arguments (callbacks)
function applyTwice(fn, value) {
    return fn(fn(value));
}
console.log(applyTwice(x => x * 3, 2));

// Functions returning functions + CLOSURE: the inner function remembers outer variables
function makeCounter() {
    let count = 0;
    return function () {
        count++;
        return count;
    };
}
const counter = makeCounter();
counter(); counter();
console.log(counter());   // 3 - count lives on inside the closure

// IIFE - Immediately Invoked Function Expression
(function () {
    console.log("IIFE runs immediately");
})();

// Pass by value vs sharing a reference
function modify(num, obj) {
    num = 100;        // local copy only
    obj.changed = true;  // mutates the caller's object
}
let n = 1;
const o = {};
modify(n, o);
console.log(n, o);
