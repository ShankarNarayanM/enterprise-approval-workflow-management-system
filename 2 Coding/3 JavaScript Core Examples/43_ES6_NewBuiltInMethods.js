/*
 * Topic: ES6 - New Built-in Methods (Array, String, Number, Math, Object)
 * Core idea: alongside new syntax, ES6 added many methods that replaced
 * common hand-written helpers and tricky idioms. This file shows each one
 * next to the ES5 way it replaced.
 */

// ===================== Array =====================

// Array.from(arrayLike, mapFn) - convert array-likes / iterables into real arrays
// ES5: Array.prototype.slice.call(arguments)
console.log(Array.from("abc"), Array.from(new Set([1, 1, 2])));
console.log(Array.from({ length: 5 }, (_, i) => i * 2));   // generate a range

// Array.of(...items) - fixes the new Array(n) surprise
console.log(new Array(3), Array.of(3), Array.of(1, 2, 3));

// find / findIndex - ES5 needed filter(...)[0] or a manual loop
const users = [{ id: 1, name: "Asha" }, { id: 2, name: "Ravi" }];
console.log(users.filter(u => u.id === 2)[0], users.find(u => u.id === 2), users.findIndex(u => u.id === 2));

// fill(value, start, end)
console.log(new Array(5).fill(0), [1, 2, 3, 4, 5].fill(9, 1, 3));

// copyWithin(target, start) - copies part of the array over itself
console.log([1, 2, 3, 4, 5].copyWithin(0, 3));

// entries() / keys() / values() - iterators for for...of
for (const [i, u] of users.entries()) console.log(i, u.name);

// includes (ES2016) - ES5 used indexOf(x) !== -1, which fails for NaN
console.log([1, NaN].indexOf(NaN) !== -1, [1, NaN].includes(NaN));

// ===================== String =====================

const file = "report-2026.pdf";

// includes / startsWith / endsWith - ES5: indexOf(x) !== -1, indexOf(x) === 0 ...
console.log(file.indexOf("2026") !== -1, file.includes("2026"));
console.log(file.startsWith("report"), file.endsWith(".pdf"), file.startsWith("2026", 7));

// repeat(n) - ES5: new Array(n + 1).join(str)
console.log(new Array(4).join("ab"), "ab".repeat(3));

// Full Unicode support: codePointAt / String.fromCodePoint / for...of handles emoji correctly
const emoji = "😀";
console.log(emoji.length, [...emoji].length, emoji.codePointAt(0), String.fromCodePoint(128512));

// ===================== Number =====================

// Number.isNaN vs global isNaN - the global one converts its argument first
console.log(isNaN("hello"), Number.isNaN("hello"), Number.isNaN(NaN));

// Number.isFinite vs global isFinite
console.log(isFinite("42"), Number.isFinite("42"), Number.isFinite(42));

// Number.isInteger / isSafeInteger - ES5: x % 1 === 0
console.log(Number.isInteger(5.0), Number.isInteger(5.5), Number.isSafeInteger(2 ** 53));

// Number.EPSILON - the right way to compare floats
console.log(0.1 + 0.2 === 0.3, Math.abs(0.1 + 0.2 - 0.3) < Number.EPSILON);

// Number.parseInt / parseFloat - same as the globals, moved onto Number
console.log(Number.parseInt("42px"), Number.parseFloat("3.5kg"));

// Binary and octal literals
console.log(0b1010, 0o17, 0xff);

// ===================== Math =====================

// Math.trunc - ES5: x < 0 ? Math.ceil(x) : Math.floor(x)
console.log(Math.trunc(4.9), Math.trunc(-4.9));
console.log(Math.sign(-7), Math.sign(0), Math.sign(3));
console.log(Math.cbrt(27), Math.hypot(3, 4), Math.log10(1000), Math.log2(8));

// ===================== Object =====================

// Object.assign(target, ...sources) - shallow merge/copy (ES5 needed a for...in loop)
const defaults = { theme: "light", size: 12 };
const merged = Object.assign({}, defaults, { size: 14 });
console.log(merged);

// Object.is - like === but NaN equals NaN and +0 differs from -0
console.log(NaN === NaN, Object.is(NaN, NaN), 0 === -0, Object.is(0, -0));

// Object.setPrototypeOf / getPrototypeOf
const base = { hello() { return "hi from base"; } };
const child = Object.setPrototypeOf({}, base);
console.log(child.hello(), Object.getPrototypeOf(child) === base);

// Object.entries / values (ES2017) and fromEntries (ES2019) - complete the set
console.log(Object.entries(defaults), Object.fromEntries([["a", 1]]));
