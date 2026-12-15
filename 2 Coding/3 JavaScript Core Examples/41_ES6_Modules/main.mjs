/*
 * Topic: ES6 - Modules (import / export)
 * Core idea: before ES6, JavaScript had no module system - files shared one
 * global scope, so libraries used IIFEs, and Node invented CommonJS
 * (require / module.exports). ES6 modules are the official standard:
 * each file has its own scope, dependencies are declared with
 * import/export, and imports are resolved before any code runs.
 *
 * Node treats .mjs files (or .js with "type": "module" in package.json) as ES modules.
 * Run: node 41_ES6_Modules/main.mjs
 * In a browser: <script type="module" src="main.mjs"></script>
 */

// Named imports - names must match the exports (curly braces)
import { add, multiply, PI } from "./mathUtils.mjs";

// Rename on import with `as`
import { circleArea as areaOfCircle, sq } from "./mathUtils.mjs";

// Namespace import - everything as one object
import * as MathUtils from "./mathUtils.mjs";

// Default import - any name, no braces; can be combined with named imports
import Student, { PASS_MARK } from "./Student.mjs";

// Importing through a barrel file
import { Student as S2, add as add2 } from "./index.mjs";

// Live bindings: `count` updates when the exporting module changes it
import { count, increment } from "./counter.mjs";
import { count as sameCount } from "./counter.mjs";   // module code does NOT run twice

console.log(add(2, 3), multiply(4, 5), PI);
console.log(areaOfCircle(2).toFixed(2), sq(9));
console.log(Object.keys(MathUtils));

const s = new Student("Asha", 92);
console.log(`${s.name}: ${s.grade()} (pass mark ${PASS_MARK})`);
console.log(S2 === Student, add2 === add);   // the barrel re-exports the same objects

console.log("count before:", count);
increment();
increment();
console.log("count after:", count, sameCount);
// count = 10;  -> TypeError: imports are read-only from the importer's side

// Private helpers stay private
console.log("square exported by its own name?", "square" in MathUtils);

// Dynamic import() - load a module on demand; returns a Promise (useful for lazy loading)
const { default: LazyStudent } = await import("./Student.mjs");   // top-level await works in modules
console.log(new LazyStudent("Ravi", 70).grade());

// import.meta - information about the current module
console.log(import.meta.url.split("/").pop());

/*
 * CommonJS (older Node style) for comparison:
 *   const { add } = require("./mathUtils.js");   // runs at that line, can be conditional
 *   module.exports = { add };                     // exports a copy-like value, not a live binding
 */
