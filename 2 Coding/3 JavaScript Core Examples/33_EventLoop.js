/*
 * Topic: The Event Loop
 * Core idea: JS executes one thing at a time on a single call stack. Async
 * callbacks wait in queues and run only when the stack is EMPTY. Order of
 * priority after the current synchronous code finishes:
 *   1. process.nextTick queue      (Node only)
 *   2. Microtasks - promise .then/.catch/await continuations, queueMicrotask
 *   3. Macrotasks - setTimeout / setInterval / setImmediate / I/O callbacks
 * All microtasks are drained before the next macrotask runs.
 */

console.log("1. sync start");

// NOTE: from the main script, the relative order of these two is NOT guaranteed in Node
setTimeout(() => console.log("8. setTimeout 0 (macrotask)"), 0);

setImmediate(() => console.log("8. setImmediate (macrotask, check phase)"));

Promise.resolve().then(() => console.log("5. promise.then (microtask)"));

queueMicrotask(() => console.log("6. queueMicrotask (microtask)"));

process.nextTick(() => console.log("4. process.nextTick (before promises)"));

(async () => {
    console.log("2. async function body runs synchronously until the first await");
    await null;
    console.log("7. code after await (microtask, queued when the await ran)");
})();

console.log("3. sync end");

// setTimeout(fn, 0) is NOT immediate - it waits for the stack and all microtasks
setTimeout(() => {
    console.log("\n--- Blocking demo ---");
    const start = Date.now();
    setTimeout(() => console.log(`timer set for 10ms actually fired after ${Date.now() - start}ms`), 10);
    while (Date.now() - start < 200) {}   // busy loop blocks the ONLY thread
    console.log("busy loop finished - only now can the timer run");
}, 50);

// Microtasks inside a macrotask run before the next macrotask
setTimeout(() => {
    console.log("\n--- Nested ordering ---");
    setTimeout(() => console.log("C. next macrotask"), 0);
    Promise.resolve().then(() => console.log("B. microtask queued inside a macrotask"));
    console.log("A. macrotask body");
}, 400);

// setInterval - repeat until cleared
setTimeout(() => {
    console.log("\n--- setInterval ---");
    let count = 0;
    const id = setInterval(() => {
        count++;
        console.log("interval tick", count);
        if (count === 3) clearInterval(id);
    }, 50);
}, 500);

// Splitting heavy work into chunks keeps the program responsive
setTimeout(() => {
    console.log("\n--- Chunked work ---");
    const items = Array.from({ length: 10 }, (_, i) => i + 1);
    let sum = 0;
    function processChunk(startIndex) {
        const end = Math.min(startIndex + 3, items.length);
        for (let i = startIndex; i < end; i++) sum += items[i];
        console.log(`processed up to item ${end}`);
        if (end < items.length) setImmediate(() => processChunk(end));   // yield to the loop
        else console.log("sum =", sum);
    }
    processChunk(0);
}, 800);
