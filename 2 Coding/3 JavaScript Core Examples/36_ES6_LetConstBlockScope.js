/*
 * Topic: ES6 - let, const and Block Scope
 * Core idea: before ES6 the only keyword was `var`, which is FUNCTION-scoped
 * and hoisted - variables leaked out of if/for blocks and loop callbacks all
 * shared one variable. ES6 added `let` and `const`, which are BLOCK-scoped
 * ({ }), cannot be redeclared, and live in a "temporal dead zone" until the
 * line that declares them runs.
 */

// ES5: var leaks out of blocks
if (true) {
    var leaked = "I escaped the if block";
}
console.log(leaked);

// ES6: let/const stay inside the block
if (true) {
    let contained = "I stay inside";
    const alsoContained = 42;
}
console.log(typeof contained);   // "undefined" - not visible here

// ES5: var allows silent redeclaration (easy source of bugs)
var total = 10;
var total = 20;
console.log(total);
// let total2 = 1; let total2 = 2;  -> SyntaxError: Identifier 'total2' has already been declared

// The classic loop + callback bug
// ES5: one shared `i` - all callbacks see the final value
var es5Callbacks = [];
for (var i = 0; i < 3; i++) {
    es5Callbacks.push(function () { return i; });
}
console.log("var loop:", es5Callbacks.map(function (fn) { return fn(); }));   // [3, 3, 3]

// ES5 workaround: an IIFE to capture each value
var fixedCallbacks = [];
for (var j = 0; j < 3; j++) {
    (function (captured) {
        fixedCallbacks.push(function () { return captured; });
    })(j);
}
console.log("IIFE fix:", fixedCallbacks.map(function (fn) { return fn(); }));

// ES6: let creates a NEW binding for every iteration
const es6Callbacks = [];
for (let k = 0; k < 3; k++) {
    es6Callbacks.push(() => k);
}
console.log("let loop:", es6Callbacks.map(fn => fn()));   // [0, 1, 2]

// Hoisting difference
console.log(hoistedVar);           // undefined - declaration hoisted, value not
var hoistedVar = "var value";
try {
    console.log(notYet);           // ReferenceError - temporal dead zone
    let notYet = "let value";
} catch (e) {
    console.log(e.name + ": " + e.message);
}

// const - binding cannot change, but objects stay mutable
const config = { env: "dev" };
config.env = "prod";               // allowed
try {
    config = {};                   // not allowed
} catch (e) {
    console.log(e.name + ": " + e.message);
}
const frozen = Object.freeze({ env: "dev" });   // freeze to make the object itself read-only
frozen.env = "prod";
console.log(config.env, frozen.env);

// Block scope with shadowing
const level = "outer";
{
    const level = "inner";         // a different variable
    console.log(level);
}
console.log(level);

// var on the top level of a browser script creates a global (window) property; let/const do not
// Rule of thumb: const by default, let when you must reassign, never var
