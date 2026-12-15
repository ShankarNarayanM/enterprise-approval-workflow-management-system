/*
 * Topic: Iterators and Generators
 * Core idea: an object is ITERABLE if it has a [Symbol.iterator]() method
 * returning an iterator - an object with next() that returns
 * { value, done }. That protocol powers for...of, spread, destructuring and
 * Array.from. A generator function (function*) creates iterators the easy
 * way: `yield` pauses the function and resumes on the next next() call,
 * which also makes values LAZY - computed only when asked for.
 */

// Using an iterator manually (Java's iterator.hasNext() / next())
const fruits = ["apple", "banana", "mango"];
const it = fruits[Symbol.iterator]();
console.log(it.next());
console.log(it.next());
console.log(it.next());
console.log(it.next());   // { value: undefined, done: true }

// Looping until done - like a while (iterator.hasNext()) loop
const it2 = new Set([10, 20, 30]).values();
let step = it2.next();
while (!step.done) {
    process.stdout.write(step.value + " ");
    step = it2.next();
}
console.log();

// Removing while iterating - filter into a new array instead of mutating mid-loop
const nums = [1, 2, 3, 4, 5, 6];
console.log(nums.filter(n => n % 2 !== 0));

// A hand-written iterable (the long way)
const range = {
    from: 1,
    to: 5,
    [Symbol.iterator]() {
        let current = this.from;
        const last = this.to;
        return {
            next: () => (current <= last ? { value: current++, done: false } : { value: undefined, done: true }),
        };
    },
};
console.log([...range]);

// The same thing with a generator (the short way)
function* rangeGen(from, to, step = 1) {
    for (let i = from; i <= to; i += step) yield i;
}
console.log([...rangeGen(0, 20, 5)]);

// Generators pause - code runs step by step
function* steps() {
    console.log("  started");
    yield "first";
    console.log("  resumed");
    yield "second";
    console.log("  finishing");
}
const g = steps();
console.log(g.next().value);
console.log(g.next().value);
console.log(g.next().done);

// Infinite, lazy sequence - safe because values are produced on demand
function* fibonacci() {
    let [a, b] = [0, 1];
    while (true) {
        yield a;
        [a, b] = [b, a + b];
    }
}
function* take(iterable, n) {
    for (const v of iterable) {
        if (n-- <= 0) return;
        yield v;
    }
}
console.log([...take(fibonacci(), 10)]);

// Lazy pipeline helpers - only processes what is needed
function* mapGen(iterable, fn) { for (const v of iterable) yield fn(v); }
function* filterGen(iterable, pred) { for (const v of iterable) if (pred(v)) yield v; }
const firstThreeEvenSquares = take(filterGen(mapGen(rangeGen(1, Infinity), n => n * n), n => n % 2 === 0), 3);
console.log([...firstThreeEvenSquares]);

// yield* delegates to another iterable
function* combined() {
    yield* [1, 2];
    yield* "ab";
}
console.log([...combined()]);

// Built-in iterators: Map entries, string characters, array entries()
const map = new Map([["x", 1], ["y", 2]]);
for (const [k, v] of map) console.log(k, v);
for (const [i, ch] of [..."JS"].entries()) console.log(i, ch);

// Iterating a tree (in-order) with a recursive generator
const tree = { value: 2, left: { value: 1 }, right: { value: 3, right: { value: 4 } } };
function* inOrder(node) {
    if (!node) return;
    yield* inOrder(node.left);
    yield node.value;
    yield* inOrder(node.right);
}
console.log([...inOrder(tree)]);
