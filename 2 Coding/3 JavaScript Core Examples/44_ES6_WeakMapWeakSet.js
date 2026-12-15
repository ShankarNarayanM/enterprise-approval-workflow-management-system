/*
 * Topic: ES6 - WeakMap and WeakSet
 * Core idea: a normal Map/Set holds STRONG references - an object used as a
 * key stays in memory as long as the Map exists, even if nothing else uses
 * it (a memory leak). WeakMap/WeakSet hold WEAK references: when the object
 * is no longer reachable anywhere else, it is garbage-collected and its
 * entry disappears automatically. The price: keys must be objects, and you
 * cannot iterate them or get their size.
 *
 * Run with: node --expose-gc 44_ES6_WeakMapWeakSet.js   (to see the GC demo)
 */

// ---------- WeakMap API: set / get / has / delete only ----------
const metadata = new WeakMap();
const userA = { name: "Asha" };
metadata.set(userA, { lastLogin: "2026-12-15", visits: 3 });
console.log(metadata.get(userA), metadata.has(userA));

try {
    metadata.set("stringKey", 1);   // keys must be objects (or non-registered symbols)
} catch (e) {
    console.log(e.name + ": " + e.message);
}
console.log(metadata.size, typeof metadata.forEach);   // undefined - not iterable, no size

// ---------- Use case 1: private data per instance (pre-#private fields pattern) ----------
const privateData = new WeakMap();
class BankAccount {
    constructor(owner, balance) {
        this.owner = owner;
        privateData.set(this, { balance });
    }
    deposit(amount) {
        privateData.get(this).balance += amount;
    }
    get balance() {
        return privateData.get(this).balance;
    }
}
const acc = new BankAccount("Ravi", 1000);
acc.deposit(500);
console.log(acc.balance, Object.keys(acc));   // balance is not on the object

// ---------- Use case 2: caching results per object without leaking ----------
const cache = new WeakMap();
function expensiveReport(order) {
    if (cache.has(order)) return cache.get(order) + " (cached)";
    const result = `Report for order ${order.id}: total ${order.items.reduce((a, b) => a + b, 0)}`;
    cache.set(order, result);
    return result;
}
const order = { id: 7, items: [100, 250] };
console.log(expensiveReport(order));
console.log(expensiveReport(order));

// ---------- WeakSet: add / has / delete - "tag" objects ----------
const processed = new WeakSet();
function processOnce(job) {
    if (processed.has(job)) return `${job.name}: already processed`;
    processed.add(job);
    return `${job.name}: processing now`;
}
const job = { name: "Job-1" };
console.log(processOnce(job));
console.log(processOnce(job));

// Use case: detect circular references while walking an object
function hasCycle(obj, seen = new WeakSet()) {
    if (obj === null || typeof obj !== "object") return false;
    if (seen.has(obj)) return true;
    seen.add(obj);
    return Object.values(obj).some(v => hasCycle(v, seen));
}
const a = { name: "a" };
a.self = a;
console.log(hasCycle({ x: { y: 1 } }), hasCycle(a));

// ---------- Map vs WeakMap: garbage collection demo ----------
async function gcDemo() {
    if (typeof global.gc !== "function") {
        console.log("GC demo skipped - run with: node --expose-gc 44_ES6_WeakMapWeakSet.js");
        return;
    }
    const strong = new Map();
    const weak = new WeakMap();
    let tempUser = { name: "Temporary", data: new Array(1e6).fill("x") };
    strong.set(tempUser, "in Map");
    const weakRef = new WeakRef(tempUser);          // WeakRef (ES2021) lets us observe collection
    weak.set(tempUser, "in WeakMap");

    tempUser = null;                                 // drop our only direct reference
    await new Promise(r => setTimeout(r, 0));
    global.gc();

    console.log("Map still holds it:", strong.size);                     // 1 - the Map keeps it alive
    strong.clear();
    await new Promise(r => setTimeout(r, 0));
    global.gc();
    console.log("After Map cleared, object collected (the WeakMap did not keep it alive):", weakRef.deref() === undefined);
}
gcDemo();
