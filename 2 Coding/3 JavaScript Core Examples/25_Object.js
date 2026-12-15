/*
 * Topic: Object (as a dictionary) and the Object.* utilities
 * Core idea: plain objects are the everyday key/value structure in JS
 * (and map 1:1 to JSON). Keys are always strings (or symbols) - number keys
 * are converted to strings. Use an object for fixed, known "records"; use a
 * Map when keys are dynamic, non-string, or added/removed often.
 */

const student = { name: "Dinesh", age: 28, city: "Chennai" };

// Dot vs bracket access - brackets allow dynamic / computed keys
const field = "city";
console.log(student.name, student[field]);

// Add / update / delete
student.email = "dinesh@example.com";
student.age = 29;
delete student.email;
console.log(student);

// Check for a key - `in` includes inherited keys, Object.hasOwn only own keys
console.log("age" in student, Object.hasOwn(student, "toString"), "toString" in student);

// Object.keys / values / entries | Params: obj (Required) | Returns: array | O(n)
console.log(Object.keys(student));
console.log(Object.values(student));
for (const [key, value] of Object.entries(student)) console.log(`${key} -> ${value}`);

// Object.fromEntries - transform an object via entries
const prices = { pen: 10, book: 200, bag: 800 };
const discounted = Object.fromEntries(
    Object.entries(prices).map(([item, price]) => [item, price * 0.9])
);
console.log(discounted);

// Number keys become strings
const scores = {};
scores[1] = "first";
console.log(Object.keys(scores), typeof Object.keys(scores)[0]);

// Shorthand properties and computed keys
const lang = "js", version = 22;
const info = { lang, version, [`${lang}_ready`]: true };
console.log(info);

// Shallow copy and merge - spread or Object.assign (later keys win)
const defaults = { theme: "light", fontSize: 14 };
const userPrefs = { theme: "dark" };
console.log({ ...defaults, ...userPrefs });
console.log(Object.assign({}, defaults, userPrefs));

// Shallow vs deep copy
const profile = { name: "Asha", address: { city: "Madurai" } };
const shallow = { ...profile };
const deep = structuredClone(profile);
profile.address.city = "Trichy";
console.log(shallow.address.city, deep.address.city);   // Trichy Madurai

// Object.freeze (no changes) vs Object.seal (no add/delete, edits allowed)
const frozen = Object.freeze({ a: 1 });
const sealed = Object.seal({ b: 1 });
frozen.a = 99; sealed.b = 99; sealed.c = 5;
console.log(frozen, sealed, Object.isFrozen(frozen));

// JSON - serialize / parse objects
const json = JSON.stringify(student);
console.log(json, JSON.parse(json).name);
console.log(JSON.stringify({ a: 1, list: [1, 2] }, null, 2));

// Counting with an object
const votes = ["A", "B", "A", "C", "A"];
const tally = {};
for (const v of votes) tally[v] = (tally[v] ?? 0) + 1;
console.log(tally);

// Comparing objects by content (simple, order-sensitive)
console.log(JSON.stringify({ x: 1 }) === JSON.stringify({ x: 1 }));
