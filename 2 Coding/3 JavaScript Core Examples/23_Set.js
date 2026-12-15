/*
 * Topic: Set
 * Core idea: a Set stores UNIQUE values and - unlike Java's HashSet - always
 * remembers INSERTION ORDER (so it behaves like LinkedHashSet). Uniqueness
 * uses SameValueZero (basically ===): two different objects with the same
 * contents are both kept. There is no built-in sorted set (TreeSet); sort a
 * copy as an array when you need order.
 */

const fruits = new Set(["apple", "banana", "apple", "mango"]);
console.log(fruits, fruits.size);   // duplicate "apple" removed

// add(value) | Set | Params: value (Required) | Returns: the Set (chainable) | O(1)
fruits.add("kiwi").add("banana");
console.log(fruits);

// has(value) | Set | Returns: boolean | O(1) - much faster than array.includes O(n)
console.log(fruits.has("mango"), fruits.has("grape"));

// delete(value) | Returns: boolean | O(1)
console.log(fruits.delete("banana"), fruits);

// Iteration - insertion order is guaranteed
for (const f of fruits) process.stdout.write(f + " ");
console.log();
fruits.forEach(f => process.stdout.write(f.toUpperCase() + " "));
console.log();

// Removing duplicates from an array - the classic one-liner
const nums = [3, 1, 3, 2, 1, 5];
const unique = [...new Set(nums)];
console.log(unique);

// Sorted unique values (TreeSet-like behaviour)
console.log([...new Set(nums)].sort((a, b) => a - b));

// Set operations
const a = new Set([1, 2, 3, 4]);
const b = new Set([3, 4, 5, 6]);

// Node 22+ has built-in set methods
console.log(a.union(b));
console.log(a.intersection(b));
console.log(a.difference(b));
console.log(a.symmetricDifference(b));
console.log(new Set([1, 2]).isSubsetOf(a));

// The portable way (works in every JS version)
const intersection = new Set([...a].filter(x => b.has(x)));
console.log(intersection);

// Object identity - different objects are distinct members
const people = new Set();
people.add({ id: 1 });
people.add({ id: 1 });
console.log(people.size);   // 2

// Dedupe objects by a key using a Set of seen keys
const users = [{ id: 1, n: "A" }, { id: 2, n: "B" }, { id: 1, n: "A2" }];
const seen = new Set();
const uniqueUsers = users.filter(u => !seen.has(u.id) && seen.add(u.id));
console.log(uniqueUsers);

// First repeating character - O(n) with a Set
function firstRepeat(str) {
    const s = new Set();
    for (const ch of str) {
        if (s.has(ch)) return ch;
        s.add(ch);
    }
    return null;
}
console.log(firstRepeat("programming"));

// clear() | Returns: undefined | O(n)
fruits.clear();
console.log(fruits.size);
