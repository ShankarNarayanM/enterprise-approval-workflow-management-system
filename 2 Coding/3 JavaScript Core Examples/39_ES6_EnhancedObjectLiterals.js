/*
 * Topic: ES6 - Enhanced Object Literals
 * Core idea: ES6 made object literals shorter and more powerful:
 * property shorthand ({ name } instead of { name: name }), method
 * shorthand (greet() {} instead of greet: function () {}), computed
 * property names ({ [key]: value }), and `super` inside object methods.
 */

const name = "Asha";
const age = 22;
const course = "Full Stack";

// ---------- Property shorthand ----------
// ES5
var es5Student = { name: name, age: age, course: course };
// ES6 - when the key matches the variable name
const student = { name, age, course };
console.log(es5Student, student);

// Very common when returning several values from a function
function getStats(nums) {
    const min = Math.min(...nums);
    const max = Math.max(...nums);
    const avg = nums.reduce((a, b) => a + b, 0) / nums.length;
    return { min, max, avg };
}
console.log(getStats([4, 8, 6]));

// ---------- Method shorthand ----------
// ES5
var es5Calc = {
    add: function (a, b) { return a + b; },
};
// ES6
const calc = {
    add(a, b) { return a + b; },
    multiply(a, b) { return a * b; },
    get description() { return "A tiny calculator"; },   // getters/setters work too
};
console.log(es5Calc.add(2, 3), calc.add(2, 3), calc.multiply(2, 3), calc.description);

// ---------- Computed property names ----------
// ES5: create the object first, then assign the dynamic key
var field = "email";
var es5User = {};
es5User[field] = "asha@mail.com";

// ES6: compute the key inside the literal
const user = {
    [field]: "asha@mail.com",
    [`${field}Verified`]: true,
    ["created" + "At"]: "2026-12-15",
};
console.log(es5User, user);

// Typical use: updating a form field by name (React-style handler)
function updateField(state, fieldName, value) {
    return { ...state, [fieldName]: value };
}
let form = { username: "", password: "" };
form = updateField(form, "username", "asha");
console.log(form);

// Building a lookup from an array with computed keys
const statusCodes = [[200, "OK"], [404, "Not Found"], [500, "Server Error"]];
const lookup = statusCodes.reduce((acc, [code, text]) => ({ ...acc, [code]: text }), {});
console.log(lookup[404]);

// Symbol keys must be computed
const ID = Symbol("id");
const record = { [ID]: 101, title: "Report" };
console.log(record[ID], Object.keys(record));   // symbol keys are hidden from keys()

// ---------- super in object methods (via prototype) ----------
const animal = {
    describe() { return "I am an animal"; },
};
const dog = {
    __proto__: animal,                            // set the prototype in the literal
    describe() { return super.describe() + " - specifically a dog"; },
};
console.log(dog.describe());

// Everything together
const product = "laptop";
const price = 55000;
const cart = {
    product,
    price,
    [`${product}Qty`]: 2,
    total() { return this.price * this[`${this.product}Qty`]; },
};
console.log(cart, cart.total());
