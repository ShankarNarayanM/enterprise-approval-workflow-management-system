/*
 * Topic: Priority Queue (Binary Heap)
 * Core idea: JavaScript has no built-in PriorityQueue, so you implement a
 * binary heap - a complete binary tree stored in an array where parent i has
 * children 2i+1 and 2i+2. A comparator decides the order (min-heap, max-heap
 * or by any field), exactly like passing a Comparator to Java's PriorityQueue.
 * push/pop are O(log n), peek is O(1).
 */

class PriorityQueue {
    #heap = [];
    #compare;

    // Default comparator gives a MIN-heap (smallest first)
    constructor(compare = (a, b) => a - b) {
        this.#compare = compare;
    }

    get size() { return this.#heap.length; }
    isEmpty() { return this.#heap.length === 0; }
    peek() { return this.#heap[0]; }                     // O(1)

    push(value) {                                        // O(log n)
        this.#heap.push(value);
        let i = this.#heap.length - 1;
        while (i > 0) {                                  // sift UP
            const parent = (i - 1) >> 1;
            if (this.#compare(this.#heap[i], this.#heap[parent]) >= 0) break;
            [this.#heap[i], this.#heap[parent]] = [this.#heap[parent], this.#heap[i]];
            i = parent;
        }
    }

    pop() {                                              // O(log n)
        if (this.isEmpty()) return undefined;
        const top = this.#heap[0];
        const last = this.#heap.pop();
        if (this.#heap.length) {
            this.#heap[0] = last;
            let i = 0;
            while (true) {                               // sift DOWN
                const l = 2 * i + 1, r = l + 1;
                let best = i;
                if (l < this.size && this.#compare(this.#heap[l], this.#heap[best]) < 0) best = l;
                if (r < this.size && this.#compare(this.#heap[r], this.#heap[best]) < 0) best = r;
                if (best === i) break;
                [this.#heap[i], this.#heap[best]] = [this.#heap[best], this.#heap[i]];
                i = best;
            }
        }
        return top;
    }
}

// Min-heap
const minPq = new PriorityQueue();
[40, 10, 30, 5, 20].forEach(n => minPq.push(n));
console.log("Min:", minPq.peek());
const ascending = [];
while (!minPq.isEmpty()) ascending.push(minPq.pop());
console.log(ascending);

// Max-heap - just reverse the comparator
const maxPq = new PriorityQueue((a, b) => b - a);
[40, 10, 30, 5, 20].forEach(n => maxPq.push(n));
console.log("Max:", maxPq.pop(), maxPq.pop());

// Objects by priority - lower number = more urgent; tie-break by name
const tasks = new PriorityQueue((a, b) => a.priority - b.priority || a.name.localeCompare(b.name));
tasks.push({ name: "Write report", priority: 3 });
tasks.push({ name: "Fix prod bug", priority: 1 });
tasks.push({ name: "Code review", priority: 2 });
tasks.push({ name: "Answer email", priority: 3 });
while (!tasks.isEmpty()) {
    const t = tasks.pop();
    console.log(`P${t.priority}: ${t.name}`);
}

// K largest elements - keep a MIN-heap of size k, O(n log k)
function kLargest(nums, k) {
    const pq = new PriorityQueue();
    for (const n of nums) {
        pq.push(n);
        if (pq.size > k) pq.pop();   // drop the smallest
    }
    const out = [];
    while (!pq.isEmpty()) out.push(pq.pop());
    return out.reverse();
}
console.log(kLargest([3, 2, 1, 5, 6, 4, 9, 7], 3));

// Merge K sorted arrays - heap holds [value, arrayIndex, elementIndex]
function mergeKSorted(arrays) {
    const pq = new PriorityQueue((a, b) => a[0] - b[0]);
    arrays.forEach((arr, i) => arr.length && pq.push([arr[0], i, 0]));
    const result = [];
    while (!pq.isEmpty()) {
        const [value, ai, ei] = pq.pop();
        result.push(value);
        if (ei + 1 < arrays[ai].length) pq.push([arrays[ai][ei + 1], ai, ei + 1]);
    }
    return result;
}
console.log(mergeKSorted([[1, 4, 7], [2, 5, 8], [0, 3, 6, 9]]));

// Quick and simple alternative for small data: sort an array (O(n log n) per insert)
const simple = [5, 1, 3];
simple.push(2);
simple.sort((a, b) => a - b);
console.log("Smallest via sort:", simple.shift());
