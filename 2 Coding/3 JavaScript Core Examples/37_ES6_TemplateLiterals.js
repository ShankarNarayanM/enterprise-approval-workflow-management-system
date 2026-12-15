/*
 * Topic: ES6 - Template Literals
 * Core idea: strings in backticks (`...`) can embed any expression with
 * ${ }, span multiple lines without \n, and be processed by a "tag"
 * function. Before ES6, every dynamic string was built with + concatenation.
 */

const name = "Asha", course = "Spring Boot", fee = 25000, discount = 0.1;

// ES5: concatenation
var es5 = "Hello " + name + ", your " + course + " fee is Rs." + fee * (1 - discount) + ".";
console.log(es5);

// ES6: interpolation - any expression works inside ${}
const es6 = `Hello ${name}, your ${course} fee is Rs.${fee * (1 - discount)}.`;
console.log(es6);

// Expressions: ternaries, function calls, method calls
const marks = 82;
console.log(`Result: ${marks >= 50 ? "PASS" : "FAIL"} | Name: ${name.toUpperCase()} | Max: ${Math.max(70, marks)}`);

// Multi-line strings
// ES5
var es5Multi = "Line 1\n" +
    "Line 2";
// ES6 - the line breaks are kept as written
const es6Multi = `Line 1
Line 2`;
console.log(es5Multi === es6Multi);

// Building HTML with map + join (very common in plain-JS frontends)
const items = [{ name: "Pen", price: 10 }, { name: "Book", price: 250 }];
const html = `
<ul>
  ${items.map(item => `<li>${item.name}: Rs.${item.price}</li>`).join("\n  ")}
</ul>`;
console.log(html);

// Nested template literals
const user = { name: "Ravi", isAdmin: true };
console.log(`Welcome ${user.name}${user.isAdmin ? ` (admin since ${2024})` : ""}`);

// Tagged templates - a function receives the static parts and the values separately
function highlight(strings, ...values) {
    return strings.reduce((out, str, i) => out + str + (i < values.length ? `[${values[i]}]` : ""), "");
}
console.log(highlight`Student ${name} scored ${marks} in ${course}`);

// Practical tag: escape user input before inserting it into HTML
function safeHtml(strings, ...values) {
    const escape = v => String(v).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
    return strings.reduce((out, str, i) => out + str + (i < values.length ? escape(values[i]) : ""), "");
}
const comment = `<script>alert("hacked")</script>`;
console.log(safeHtml`<p>${comment}</p>`);

// Practical tag: currency formatting
function inr(strings, ...values) {
    const fmt = v => (typeof v === "number" ? v.toLocaleString("en-IN", { style: "currency", currency: "INR" }) : v);
    return strings.reduce((out, str, i) => out + str + (i < values.length ? fmt(values[i]) : ""), "");
}
console.log(inr`Total payable: ${1250000} for ${course}`);

// String.raw - backslashes are NOT treated as escape sequences
console.log(`C:\new\table`);           // \n and \t become newline and tab
console.log(String.raw`C:\new\table`); // printed exactly as written

// Template literal vs JSON - JSON must still use double quotes inside
console.log(`{"name": "${name}", "marks": ${marks}}`);
