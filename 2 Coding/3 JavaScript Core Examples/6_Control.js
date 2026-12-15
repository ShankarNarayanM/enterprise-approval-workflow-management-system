/*
 * Topic: Control Statements (Loops)
 * Core idea: JavaScript has Java's classic for / while / do-while, plus two
 * extra loops that are easy to mix up: for...of iterates VALUES of an
 * iterable (arrays, strings, Maps, Sets), for...in iterates KEYS of an object.
 */

// Classic for
for (let i = 1; i <= 5; i++) {
    process.stdout.write(i + " ");
}
console.log();

// while
let count = 5;
while (count > 0) {
    process.stdout.write(count + " ");
    count--;
}
console.log();

// do-while - runs at least once
let attempt = 10;
do {
    console.log("Runs once even though condition is false:", attempt);
} while (attempt < 5);

// for...of - values of any iterable
const fruits = ["apple", "banana", "mango"];
for (const fruit of fruits) console.log(fruit);
for (const ch of "Hi!") process.stdout.write(ch + "-");
console.log();

// for...of with index using entries()
for (const [index, fruit] of fruits.entries()) console.log(index, fruit);

// for...in - keys of an object (avoid it on arrays)
const student = { name: "Dinesh", age: 28, city: "Chennai" };
for (const key in student) console.log(`${key} = ${student[key]}`);

// break and continue
for (let i = 1; i <= 10; i++) {
    if (i % 2 === 0) continue;   // skip evens
    if (i > 7) break;            // stop entirely
    process.stdout.write(i + " ");
}
console.log();

// Labeled break - exit an outer loop from an inner one
outer:
for (let i = 1; i <= 3; i++) {
    for (let j = 1; j <= 3; j++) {
        if (i * j === 4) {
            console.log("Found product 4 at", i, j);
            break outer;
        }
    }
}

// Nested loops - pattern printing
for (let i = 1; i <= 4; i++) {
    console.log("*".repeat(i));
}

// Multiplication table
const n = 5;
for (let i = 1; i <= 5; i++) console.log(`${n} x ${i} = ${n * i}`);

// forEach - array method, cannot use break/continue
fruits.forEach((fruit, i) => console.log(`#${i + 1}: ${fruit}`));
