/*
 * Topic: Arrow Functions (JavaScript's lambdas)
 * Core idea: arrow functions are a short syntax for function expressions,
 * the JS counterpart of Java lambdas - but no functional interface is
 * needed, any function can be passed anywhere. Key difference from normal
 * functions: arrows do NOT have their own `this` - they capture it from the
 * surrounding scope.
 */

// Full form vs short forms
const addFull = (a, b) => {
    return a + b;
};
const add = (a, b) => a + b;        // single expression -> implicit return
const square = x => x * x;          // one param -> parentheses optional
const greet = () => "Hello!";       // no params -> empty parentheses
const makeUser = (name) => ({ name, active: true });  // return an object: wrap in ()

console.log(addFull(2, 3), add(2, 3), square(4), greet(), makeUser("Asha"));

// Passing behaviour (like Java's Comparator / Predicate / Function)
const numbers = [5, 3, 8, 1, 9, 2];

// sort with comparator
console.log([...numbers].sort((a, b) => a - b));

// filter(predicate) | Array | Params: callback (Required) | Returns: new array | O(n)
console.log(numbers.filter(n => n % 2 === 0));

// map(fn) | Array | Params: callback (Required) | Returns: new array | O(n)
console.log(numbers.map(n => n * 10));

// reduce(fn, initial) | Array | Params: callback (Required), initial (Optional) | Returns: any | O(n)
console.log(numbers.reduce((sum, n) => sum + n, 0));

// forEach(fn) | Array | Returns: undefined | O(n)
numbers.forEach((n, i) => process.stdout.write(`${i}:${n} `));
console.log();

// Chaining - like Java Streams: filter -> map -> reduce
const total = numbers
    .filter(n => n > 2)
    .map(n => n * n)
    .reduce((acc, n) => acc + n, 0);
console.log(total);

// Sorting objects by a field
const students = [
    { name: "Ravi", marks: 82 },
    { name: "Asha", marks: 95 },
    { name: "John", marks: 70 },
];
students.sort((a, b) => b.marks - a.marks);
console.log(students.map(s => s.name));

// Higher-order function returning an arrow
const multiplier = factor => n => n * factor;
const triple = multiplier(3);
console.log(triple(7));

// some / every / find
console.log(numbers.some(n => n > 8), numbers.every(n => n > 0), numbers.find(n => n > 4));

// `this` difference - arrow captures the outer `this`
const timer = {
    seconds: 10,
    regular() {
        return [1].map(function () { return this?.seconds; });   // own `this` -> undefined
    },
    arrow() {
        return [1].map(() => this.seconds);   // inherits timer's `this`
    },
};
console.log(timer.regular(), timer.arrow());
