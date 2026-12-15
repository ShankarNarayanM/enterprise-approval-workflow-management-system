/*
 * Topic: Sorting & Utility Helpers (the Collections / Arrays / Math toolbox)
 * Core idea: Java keeps helpers in utility classes (Collections, Arrays,
 * Math). JavaScript spreads them across built-ins: Array methods, Array.from,
 * Math, Number, Intl, structuredClone. The one rule to remember: sort()
 * MUTATES and compares as STRINGS unless you pass a comparator. sort() is
 * stable (equal elements keep their order) since ES2019.
 */

const nums = [25, 3, 100, 7, 42];

// sort(comparator) | Array (mutates) | Params: compareFn (Optional) | Returns: same array | O(n log n)
console.log([...nums].sort());                   // string order - [100, 25, 3, 42, 7]
console.log([...nums].sort((a, b) => a - b));    // ascending
console.log([...nums].sort((a, b) => b - a));    // descending (Collections.reverseOrder)

// toSorted / toReversed / with - copy-returning versions (originals untouched)
console.log(nums.toSorted((a, b) => a - b), nums.toReversed(), nums.with(0, 0), nums);

// Strings - localeCompare handles case and accents properly
const names = ["banana", "Zebra", "apple", "Cherry"];
console.log(names.toSorted());   // uppercase first (code-unit order): Cherry, Zebra, apple, banana
console.log(names.toSorted((a, b) => a.localeCompare(b, "en", { sensitivity: "base" })));

// Multi-key sort - department ascending, then salary descending (thenComparing)
const staff = [
    { name: "Asha", dept: "IT", salary: 70000 },
    { name: "Ravi", dept: "HR", salary: 50000 },
    { name: "Meena", dept: "IT", salary: 90000 },
    { name: "John", dept: "HR", salary: 60000 },
];
staff.sort((a, b) => a.dept.localeCompare(b.dept) || b.salary - a.salary);
console.log(staff.map(s => `${s.dept}:${s.name}`));

// Reusable comparator builder
const by = (key, order = "asc") => (a, b) =>
    (a[key] > b[key] ? 1 : a[key] < b[key] ? -1 : 0) * (order === "asc" ? 1 : -1);
console.log(staff.toSorted(by("name")).map(s => s.name));

// min / max / sum / frequency
console.log(Math.max(...nums), Math.min(...nums), nums.reduce((a, b) => a + b, 0));
const freq = ["a", "b", "a", "c", "a"].filter(x => x === "a").length;
console.log("frequency of a:", freq);

// Fill, create and copy (Arrays.fill / Collections.nCopies / Arrays.copyOf)
console.log(new Array(4).fill("-"), Array.from({ length: 4 }, (_, i) => i * i), nums.slice(0, 2));

// Shuffle - Fisher-Yates (Collections.shuffle)
function shuffle(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
}
console.log(shuffle([1, 2, 3, 4, 5]).length);

// Binary search on a sorted array (Collections.binarySearch)
function binarySearch(arr, target) {
    let lo = 0, hi = arr.length - 1;
    while (lo <= hi) {
        const mid = (lo + hi) >> 1;
        if (arr[mid] === target) return mid;
        arr[mid] < target ? (lo = mid + 1) : (hi = mid - 1);
    }
    return -(lo + 1);   // Java-style: -(insertion point) - 1
}
const sorted = nums.toSorted((a, b) => a - b);
console.log(binarySearch(sorted, 42), binarySearch(sorted, 50));

// Rotate and swap (Collections.rotate / Collections.swap)
const rotate = (arr, k) => arr.slice(-k % arr.length).concat(arr.slice(0, -k % arr.length));
console.log(rotate([1, 2, 3, 4, 5], 2));

// Equality of arrays (Arrays.equals) - no built-in, compare element by element
const arraysEqual = (a, b) => a.length === b.length && a.every((v, i) => v === b[i]);
console.log(arraysEqual([1, 2], [1, 2]), [1, 2] === [1, 2]);

// Unmodifiable (Collections.unmodifiableList)
const readOnly = Object.freeze([1, 2, 3]);
try { readOnly.push(4); } catch (e) { console.log(e.constructor.name, "- frozen array"); }

// Math helpers
console.log(Math.round(4.5), Math.floor(4.9), Math.ceil(4.1), Math.abs(-7), Math.sqrt(49), Math.pow(2, 8));
console.log(Math.floor(Math.random() * 6) + 1);   // random 1..6

// Number formatting
console.log((1234.5678).toFixed(2), Number.isInteger(5.0), Number.parseFloat("3.5kg"));
console.log(new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" }).format(1250000));

// Dates
const d = new Date(2026, 0, 15);   // months are 0-based: 0 = January
console.log(d.toDateString(), d.getMonth() + 1, d.toLocaleDateString("en-IN"));
// toISOString() is always UTC - in India (UTC+5:30) local midnight becomes the PREVIOUS day
console.log(d.toISOString());

// Deep copy
const nested = { list: [1, 2], meta: { ok: true } };
const clone = structuredClone(nested);
clone.list.push(3);
console.log(nested.list, clone.list);
