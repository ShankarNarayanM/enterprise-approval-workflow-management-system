/*
 * Topic: ES6 - Default Parameters, Rest Parameters and the Spread Operator
 * Core idea: before ES6, optional arguments were handled with `x = x || ...`
 * (which wrongly replaced 0 and ""), variable arguments used the array-like
 * `arguments` object, and passing an array as separate arguments needed
 * fn.apply(null, arr). ES6 replaced all three with dedicated syntax.
 */

// ---------- Default parameters ----------
// ES5: manual defaults - bug: 0 and "" are falsy, so they get overwritten
function es5Discount(price, percent) {
    percent = percent || 10;
    return price - price * percent / 100;
}
console.log(es5Discount(1000), es5Discount(1000, 0));   // 900, 900 <- 0% was ignored!

// ES6: defaults apply ONLY when the argument is undefined
function discount(price, percent = 10) {
    return price - (price * percent) / 100;
}
// passing undefined uses the default; null does NOT (null counts as a value -> 0%)
console.log(discount(1000), discount(1000, 0), discount(1000, undefined), discount(1000, null));

// Defaults can use earlier parameters and function calls (evaluated at call time)
function createId(prefix = "USR", num = Date.now() % 1000, id = `${prefix}-${num}`) {
    return id;
}
console.log(createId("EMP", 7));

// Required-parameter trick
const required = name => { throw new Error(`Missing parameter: ${name}`); };
function register(email = required("email")) {
    return `Registered ${email}`;
}
try {
    register();
} catch (e) {
    console.log(e.message);
}

// ---------- Rest parameters ----------
// ES5: `arguments` - array-LIKE, no map/reduce, unavailable in arrow functions
function es5Sum() {
    var args = Array.prototype.slice.call(arguments);   // convert to a real array first
    return args.reduce(function (a, b) { return a + b; }, 0);
}
console.log(es5Sum(1, 2, 3));

// ES6: ...rest is a real array, and must be the LAST parameter
function sum(...nums) {
    return nums.reduce((a, b) => a + b, 0);
}
function logWithLevel(level, ...messages) {
    console.log(`[${level}]`, messages.join(" "));
}
console.log(sum(1, 2, 3, 4), sum());
logWithLevel("INFO", "Server", "started", "on", "8080");

// ---------- Spread operator ----------
const scores = [72, 95, 88];

// ES5: apply to pass an array as separate arguments
console.log(Math.max.apply(null, scores));
// ES6: spread
console.log(Math.max(...scores));

// ES5: concat / slice for combining and copying arrays
var es5Combined = [1, 2].concat(scores, [100]);
var es5Copy = scores.slice();
// ES6
const combined = [1, 2, ...scores, 100];
const copy = [...scores];
console.log(es5Combined, combined, copy !== scores);

// Spread any iterable: strings, Sets, Maps
console.log([..."hello"], [...new Set([1, 1, 2])], [...new Map([["a", 1]])]);

// Spread into constructors (impossible with apply in ES5)
const dateParts = [2026, 11, 25];
console.log(new Date(...dateParts).toDateString());

// Object spread (ES2018) - same idea for objects
const defaults = { theme: "light", pageSize: 10 };
const prefs = { ...defaults, theme: "dark" };
console.log(prefs);

// Rest + spread together: forward all arguments to another function
function withTiming(fn) {
    return (...args) => {
        const start = Date.now();
        const result = fn(...args);
        console.log(`${fn.name} took ${Date.now() - start}ms`);
        return result;
    };
}
console.log(withTiming(sum)(10, 20, 30));
