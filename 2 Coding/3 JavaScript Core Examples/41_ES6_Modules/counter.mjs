/*
 * counter.mjs - shows that imports are LIVE BINDINGS and that a module's
 * top-level code runs only ONCE, no matter how many files import it.
 */

console.log("  (counter.mjs top-level code runs once)");

export let count = 0;

export function increment() {
    count++;
}
