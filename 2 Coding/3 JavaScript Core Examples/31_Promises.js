/*
 * Topic: Promises
 * Core idea: JavaScript runs on a SINGLE thread, so slow work (network,
 * files, timers) must not block. A Promise is a placeholder for a value that
 * arrives later. It is in one of three states: pending -> fulfilled (resolve)
 * or rejected (reject), and settles only once. .then() chains the next step,
 * .catch() handles any failure above it, .finally() always runs.
 * Roughly comparable to Java's CompletableFuture.
 */

// Creating a promise - simulate a slow API call with setTimeout
function fetchUser(id) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (id <= 0) reject(new Error(`Invalid user id ${id}`));
            else resolve({ id, name: `User${id}` });
        }, 100);
    });
}

function fetchOrders(user) {
    return new Promise(resolve => setTimeout(() => resolve([`${user.name}-order1`, `${user.name}-order2`]), 100));
}

const delay = (ms, value) => new Promise(resolve => setTimeout(() => resolve(value), ms));

console.log("1. Request sent (code keeps running, nothing blocks)");

// then / catch / finally - each .then returns a NEW promise, so steps chain
fetchUser(1)
    .then(user => {
        console.log("2. Got user:", user.name);
        return fetchOrders(user);          // returning a promise waits for it
    })
    .then(orders => console.log("3. Got orders:", orders))
    .catch(err => console.log("Failed:", err.message))
    .finally(() => {
        console.log("4. Chain finished");
        runCombinators();
    });

// Rejection is caught by .catch
fetchUser(-1)
    .then(user => console.log("never runs", user))
    .catch(err => console.log("Caught rejection:", err.message));

// Promise combinators - running async work in PARALLEL
function runCombinators() {
    // Promise.all - wait for ALL; rejects as soon as ANY rejects
    Promise.all([fetchUser(1), fetchUser(2), fetchUser(3)])
        .then(users => console.log("all:", users.map(u => u.name)));

    Promise.all([fetchUser(1), fetchUser(-2)])
        .catch(err => console.log("all failed fast:", err.message));

    // Promise.allSettled - wait for all, never rejects; get each outcome
    Promise.allSettled([fetchUser(4), fetchUser(-4)])
        .then(results => console.log("allSettled:", results.map(r => r.status)));

    // Promise.race - first to SETTLE wins (success or failure) - handy for timeouts
    const timeout = new Promise((_, reject) => setTimeout(() => reject(new Error("Timeout!")), 50));
    Promise.race([fetchUser(5), timeout])
        .catch(err => console.log("race:", err.message));

    // Promise.any - first to SUCCEED wins
    Promise.any([delay(300, "slow"), delay(150, "fast"), Promise.reject(new Error("x"))])
        .then(winner => console.log("any:", winner));
}

// Already-settled promises
Promise.resolve(42).then(v => console.log("Promise.resolve gives:", v));

// Callback hell vs promises: the nested pyramid ...
setTimeout(() => {
    setTimeout(() => {
        setTimeout(() => console.log("callback pyramid done"), 10);
    }, 10);
}, 10);
// ... becomes a flat chain with promises
delay(10).then(() => delay(10)).then(() => delay(10)).then(() => console.log("flat promise chain done"));

console.log("Last line of the script runs BEFORE any promise result");
