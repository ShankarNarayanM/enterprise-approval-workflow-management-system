/*
 * Topic: After ES6 - ES2016 to ES2024 highlights
 * Core idea: since ES6 (ES2015), JavaScript gets a smaller yearly release.
 * This file lists the most useful additions by year, so you can tell
 * "modern JS" features apart and know which ones older browsers may lack.
 * (Several have their own example files - noted inline.)
 */

// ---------- ES2016 ----------
console.log("ES2016:", 2 ** 10, [1, 2, NaN].includes(NaN));     // ** operator, Array.includes

// ---------- ES2017 ----------
// async/await (see 32_AsyncAwait.js), Object.values / entries, padStart / padEnd
const prices = { pen: 10, book: 250 };
console.log("ES2017:", Object.values(prices), Object.entries(prices), "7".padStart(3, "0"));
// Trailing commas in function parameter lists are allowed
function trailing(a, b,) { return a + b; }
console.log(trailing(1, 2,));

// ---------- ES2018 ----------
// Object rest/spread, Promise.finally, async iteration (for await), regex named groups
const { pen, ...others } = prices;
console.log("ES2018:", pen, others, { ...prices, bag: 800 });
const dateMatch = "2026-12-15".match(/(?<year>\d{4})-(?<month>\d{2})-(?<day>\d{2})/);
console.log(dateMatch.groups.year, dateMatch.groups.month);

// ---------- ES2019 ----------
// flat / flatMap, Object.fromEntries, trimStart / trimEnd, optional catch binding
console.log("ES2019:", [1, [2, [3]]].flat(2), ["a b", "c"].flatMap(s => s.split(" ")));
console.log(Object.fromEntries([["x", 1], ["y", 2]]), "[" + "  hi  ".trimStart() + "]");
try { JSON.parse("{"); } catch { console.log("optional catch binding - no (e) needed"); }

// ---------- ES2020 ----------
// Optional chaining ?. , nullish coalescing ?? , BigInt, Promise.allSettled, globalThis
const user = { profile: null, settings: { volume: 0 } };
console.log("ES2020:", user.profile?.city, user.settings?.volume ?? 50, user.settings.volume || 50);
console.log(2n ** 64n, typeof globalThis);
Promise.allSettled([Promise.resolve(1), Promise.reject(new Error("x"))])
    .then(r => console.log("allSettled:", r.map(x => x.status)));

// ---------- ES2021 ----------
// replaceAll, logical assignment (||= &&= ??=), numeric separators, Promise.any, WeakRef
let config = { retries: null, debug: false };
config.retries ??= 3;
config.debug ||= true;
console.log("ES2021:", "a-b-c".replaceAll("-", "/"), config, 1_000_000 + 1);

// ---------- ES2022 ----------
// Class fields, #private, static blocks, .at(), Object.hasOwn, Error cause, top-level await (modules)
class Counter {
    #count = 0;
    static instances = 0;
    static { Counter.createdAt = "class definition time"; }
    inc() { return ++this.#count; }
}
const c = new Counter();
c.inc();
console.log("ES2022:", c.inc(), Counter.createdAt, [1, 2, 3].at(-1), Object.hasOwn({ a: 1 }, "a"));
console.log(new Error("outer", { cause: "inner reason" }).cause);

// ---------- ES2023 ----------
// Non-mutating array methods: toSorted, toReversed, toSpliced, with; findLast / findLastIndex
const nums = [3, 1, 2];
console.log("ES2023:", nums.toSorted(), nums.toReversed(), nums.with(0, 9), nums.toSpliced(1, 1), nums);
console.log([1, 2, 3, 4].findLast(n => n % 2 === 1), [1, 2, 3, 4].findLastIndex(n => n % 2 === 1));

// ---------- ES2024 ----------
// Object.groupBy / Map.groupBy, Promise.withResolvers, well-formed strings
const people = [{ n: "A", dept: "IT" }, { n: "B", dept: "HR" }, { n: "C", dept: "IT" }];
const grouped = Object.groupBy(people, p => p.dept);
console.log("ES2024:", Object.keys(grouped), grouped.IT.map(p => p.n));
const { promise, resolve } = Promise.withResolvers();
promise.then(v => console.log("withResolvers:", v));
resolve("resolved from outside");

// ---------- ES2025 (Node 22+) ----------
// Set methods (see 23_Set.js), Iterator helpers
const evens = new Set([2, 4, 6]);
console.log("ES2025:", evens.union(new Set([8])), evens.isSubsetOf(new Set([2, 4, 6, 8])));
if (typeof Iterator !== "undefined" && Iterator.prototype.map) {
    console.log([1, 2, 3, 4].values().map(n => n * 10).filter(n => n > 10).toArray());
}
