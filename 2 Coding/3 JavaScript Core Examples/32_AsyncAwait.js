/*
 * Topic: async / await
 * Core idea: async/await is syntax on top of Promises that makes async code
 * read top-to-bottom like synchronous code. An `async` function ALWAYS
 * returns a Promise. `await` pauses only that function (not the whole
 * program) until the promise settles, and a rejection becomes a normal
 * exception you handle with try/catch.
 */

const delay = (ms, value) => new Promise(resolve => setTimeout(() => resolve(value), ms));

async function getUser(id) {
    await delay(100);
    if (id <= 0) throw new Error(`User ${id} not found`);   // becomes a rejected promise
    return { id, name: `User${id}` };                        // becomes a fulfilled promise
}

async function getScore(user) {
    await delay(100);
    return user.id * 10;
}

async function main() {
    // An async function returns a promise, even for a plain value
    const p = getUser(1);
    console.log("getUser returned:", p instanceof Promise);

    // Sequential - reads like normal code
    const user = await getUser(1);
    const score = await getScore(user);
    console.log(`${user.name} scored ${score}`);

    // Error handling with try/catch/finally
    try {
        await getUser(-1);
    } catch (err) {
        console.log("Caught:", err.message);
    } finally {
        console.log("Cleanup runs either way");
    }

    // Sequential vs parallel timing
    let start = Date.now();
    await getUser(1);
    await getUser(2);
    await getUser(3);
    console.log(`Sequential: ~${Date.now() - start}ms`);

    start = Date.now();
    const users = await Promise.all([getUser(1), getUser(2), getUser(3)]);   // start all at once
    console.log(`Parallel:   ~${Date.now() - start}ms`, users.map(u => u.name));

    // Common mistake: forEach does NOT wait for async callbacks
    const ids = [1, 2, 3];
    const fromForEach = [];
    ids.forEach(async id => fromForEach.push((await getUser(id)).name));
    console.log("forEach result right away:", fromForEach);   // still empty

    // Correct: for...of (one at a time) or map + Promise.all (all at once)
    const sequential = [];
    for (const id of ids) sequential.push((await getUser(id)).name);
    console.log("for...of:", sequential);

    const parallel = await Promise.all(ids.map(async id => (await getUser(id)).name));
    console.log("map + Promise.all:", parallel);

    // Partial failure with allSettled
    const results = await Promise.allSettled([getUser(7), getUser(-7)]);
    for (const r of results) {
        console.log(r.status, r.status === "fulfilled" ? r.value.name : r.reason.message);
    }

    // Retry with back-off
    let attempt = 0;
    async function flaky() {
        attempt++;
        await delay(20);
        if (attempt < 3) throw new Error("temporary failure");
        return "success";
    }
    async function retry(fn, times) {
        for (let i = 1; i <= times; i++) {
            try {
                return await fn();
            } catch (e) {
                console.log(`  attempt ${i} failed: ${e.message}`);
                await delay(20 * i);
            }
        }
        throw new Error("All retries failed");
    }
    console.log("Retry result:", await retry(flaky, 5));

    // Timeout wrapper
    const withTimeout = (promise, ms) =>
        Promise.race([promise, new Promise((_, rej) => setTimeout(() => rej(new Error("Timed out")), ms))]);
    try {
        await withTimeout(delay(500, "too slow"), 100);
    } catch (e) {
        console.log(e.message);
    }

    // Async iteration - for await...of over an async generator
    async function* ticker(count) {
        for (let i = 1; i <= count; i++) {
            await delay(30);
            yield `tick ${i}`;
        }
    }
    for await (const t of ticker(3)) console.log(t);
}

// Top-level: always handle the returned promise
main().catch(err => console.error("Unhandled:", err));
console.log("This prints first - main() is still waiting on its first await");
