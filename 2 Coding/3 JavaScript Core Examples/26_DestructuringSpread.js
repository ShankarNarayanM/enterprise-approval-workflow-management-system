/*
 * Topic: Destructuring, Spread and Rest
 * Core idea: destructuring unpacks values from arrays (by POSITION) and
 * objects (by NAME) into variables in one statement. The same `...` syntax
 * means two opposite things: SPREAD expands a collection into pieces, REST
 * gathers remaining pieces into a collection. Java has no equivalent - this
 * is one of the most used features in modern JS and React code.
 */

// Array destructuring - by position
const colors = ["red", "green", "blue", "yellow"];
const [first, second] = colors;
console.log(first, second);

// Skip items, set defaults, collect the rest
const [, , third = "none", ...others] = colors;
console.log(third, others);
const [p = "default-p"] = [];
console.log(p);

// Swap
let a = 1, b = 2;
[a, b] = [b, a];
console.log(a, b);

// Object destructuring - by property name
const user = { id: 7, name: "Asha", role: "admin", address: { city: "Chennai", pin: "600001" } };
const { name, role } = user;
console.log(name, role);

// Rename, default, nested
const { id: userId, active = true, address: { city } } = user;
console.log(userId, active, city);

// Rest in objects - pick some keys, keep the rest (great for omitting fields)
const { role: _removed, ...publicUser } = user;
console.log(publicUser);

// Destructuring in function parameters
function printUser({ name, address: { city } = {} }) {
    console.log(`${name} lives in ${city}`);
}
printUser(user);

// Destructuring in loops
const scores = { math: 90, science: 85 };
for (const [subject, mark] of Object.entries(scores)) console.log(subject, mark);
const people = [{ n: "A", age: 30 }, { n: "B", age: 25 }];
for (const { n, age } of people) console.log(n, age);

// Spread - arrays
const nums = [1, 2, 3];
const more = [0, ...nums, 4];               // insert
const copy = [...nums];                       // shallow copy
console.log(more, copy, Math.max(...nums));   // pass as separate args
console.log([..."hello"]);                    // string -> characters

// Spread - objects (later keys override earlier ones)
const base = { theme: "light", lang: "en" };
const updated = { ...base, theme: "dark", beta: true };
console.log(updated);

// Immutable update patterns (used constantly in React state)
const todos = [{ id: 1, done: false }, { id: 2, done: false }];
const toggled = todos.map(t => (t.id === 2 ? { ...t, done: true } : t));
const added = [...todos, { id: 3, done: false }];
const removed = todos.filter(t => t.id !== 1);
console.log(toggled, added.length, removed);

// Rest parameters in functions
function logAll(label, ...values) {
    console.log(label, values);
}
logAll("Values:", 1, 2, 3);
