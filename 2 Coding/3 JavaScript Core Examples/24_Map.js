/*
 * Topic: Map
 * Core idea: Map is JavaScript's real hash map. Unlike a plain object, its
 * keys can be ANY type (numbers, objects, functions), it keeps INSERTION
 * ORDER (like LinkedHashMap), has a .size, and is built for frequent
 * add/remove. There is no built-in TreeMap - sort the entries when you
 * need key order.
 */

const stock = new Map([
    ["apple", 50],
    ["banana", 20],
]);

// set(key, value) | Map | Params: 2 Required | Returns: the Map (chainable) | O(1)
stock.set("mango", 35).set("kiwi", 10);
stock.set("apple", 60);   // existing key -> value replaced, position kept

// get(key) | Returns: value or undefined | O(1)
console.log(stock.get("apple"), stock.get("grape"));

// getOrDefault equivalent
console.log(stock.get("grape") ?? 0);

// has(key) / delete(key) / size
console.log(stock.has("kiwi"), stock.delete("kiwi"), stock.size);

// Iteration - entries in insertion order
for (const [fruit, qty] of stock) console.log(`${fruit}: ${qty}`);
stock.forEach((qty, fruit) => process.stdout.write(`${fruit}=${qty} `));
console.log();

// keys() / values() / entries() return iterators - spread into arrays
console.log([...stock.keys()], [...stock.values()]);

// Word frequency - the most common Map pattern
const sentence = "the cat and the hat and the bat";
const freq = new Map();
for (const word of sentence.split(" ")) {
    freq.set(word, (freq.get(word) ?? 0) + 1);
}
console.log(freq);

// Sort by value descending (no TreeMap - sort the entries)
const sorted = [...freq].sort((a, b) => b[1] - a[1]);
console.log(sorted[0]);   // most frequent word

// Sort by key -> new Map keeps that order
console.log(new Map([...freq].sort((a, b) => a[0].localeCompare(b[0]))));

// Non-string keys - impossible with plain objects
const visits = new Map();
const userA = { name: "Asha" };
visits.set(userA, 3);
visits.set(42, "number key");
console.log(visits.get(userA), visits.get(42));

// Object <-> Map conversion
const obj = { x: 1, y: 2 };
const fromObj = new Map(Object.entries(obj));
console.log(fromObj, Object.fromEntries(fromObj));

// Grouping into a Map - Map.groupBy (Node 21+)
const nums = [1, 2, 3, 4, 5, 6];
console.log(Map.groupBy(nums, n => (n % 2 === 0 ? "even" : "odd")));

// Two Sum - the classic hash map interview problem, O(n)
function twoSum(arr, target) {
    const seen = new Map();   // value -> index
    for (let i = 0; i < arr.length; i++) {
        const need = target - arr[i];
        if (seen.has(need)) return [seen.get(need), i];
        seen.set(arr[i], i);
    }
    return [];
}
console.log(twoSum([2, 7, 11, 15], 9));

// WeakMap - object-only keys, garbage-collected when the key is unreachable (for caches / private data)
const cache = new WeakMap();
cache.set(userA, { lastSeen: "today" });
console.log(cache.get(userA));
