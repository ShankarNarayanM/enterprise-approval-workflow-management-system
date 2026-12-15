/*
 * Topic: Queue (FIFO) and Deque
 * Core idea: an array works as a queue with push() + shift(), but shift()
 * is O(n) - every remaining element is re-indexed. Fine for small queues;
 * for large ones (e.g. BFS over big graphs) use a head pointer or a proper
 * Deque so both ends are O(1). JS has no built-in Queue/ArrayDeque.
 */

// Simple array queue - push to the back, shift from the front
const queue = [];
queue.push("A");
queue.push("B");
queue.push("C");
console.log(queue.shift(), queue);   // "A" leaves first
console.log("Front:", queue[0]);

// Efficient queue - a moving head index instead of shift()
class Queue {
    #items = [];
    #head = 0;
    enqueue(item) { this.#items.push(item); }                 // O(1)
    dequeue() {                                                // O(1)
        if (this.isEmpty()) return undefined;
        const item = this.#items[this.#head];
        this.#items[this.#head++] = undefined;                 // release the reference
        if (this.#head > 1000 && this.#head * 2 > this.#items.length) {
            this.#items = this.#items.slice(this.#head);       // occasional compaction
            this.#head = 0;
        }
        return item;
    }
    peek() { return this.#items[this.#head]; }
    isEmpty() { return this.size === 0; }
    get size() { return this.#items.length - this.#head; }
}

const q = new Queue();
[1, 2, 3, 4].forEach(n => q.enqueue(n));
console.log(q.dequeue(), q.dequeue(), q.peek(), q.size);

// Deque - circular buffer, O(1) at both ends (like Java's ArrayDeque)
class Deque {
    #buf = new Array(8);
    #head = 0;
    #size = 0;
    #grow() {
        const old = this.#buf;
        this.#buf = new Array(old.length * 2);
        for (let i = 0; i < this.#size; i++) this.#buf[i] = old[(this.#head + i) % old.length];
        this.#head = 0;
    }
    addFirst(x) {
        if (this.#size === this.#buf.length) this.#grow();
        this.#head = (this.#head - 1 + this.#buf.length) % this.#buf.length;
        this.#buf[this.#head] = x;
        this.#size++;
    }
    addLast(x) {
        if (this.#size === this.#buf.length) this.#grow();
        this.#buf[(this.#head + this.#size) % this.#buf.length] = x;
        this.#size++;
    }
    removeFirst() {
        if (!this.#size) return undefined;
        const x = this.#buf[this.#head];
        this.#head = (this.#head + 1) % this.#buf.length;
        this.#size--;
        return x;
    }
    removeLast() {
        if (!this.#size) return undefined;
        this.#size--;
        return this.#buf[(this.#head + this.#size) % this.#buf.length];
    }
    peekFirst() { return this.#size ? this.#buf[this.#head] : undefined; }
    peekLast() { return this.#size ? this.#buf[(this.#head + this.#size - 1) % this.#buf.length] : undefined; }
    get size() { return this.#size; }
    *[Symbol.iterator]() {
        for (let i = 0; i < this.#size; i++) yield this.#buf[(this.#head + i) % this.#buf.length];
    }
}

const dq = new Deque();
dq.addLast(2); dq.addLast(3); dq.addFirst(1); dq.addFirst(0);
console.log([...dq], dq.peekFirst(), dq.peekLast());
console.log(dq.removeFirst(), dq.removeLast(), [...dq]);

// Palindrome check with a deque - compare both ends
function isPalindrome(str) {
    const d = new Deque();
    for (const ch of str) d.addLast(ch);
    while (d.size > 1) if (d.removeFirst() !== d.removeLast()) return false;
    return true;
}
console.log(isPalindrome("racecar"), isPalindrome("hello"));

// BFS on a graph - the #1 use case for a queue
const graph = { A: ["B", "C"], B: ["D"], C: ["D", "E"], D: ["F"], E: ["F"], F: [] };
function bfs(start) {
    const visited = new Set([start]);
    const order = [];
    const bq = new Queue();
    bq.enqueue(start);
    while (!bq.isEmpty()) {
        const node = bq.dequeue();
        order.push(node);
        for (const next of graph[node]) {
            if (!visited.has(next)) { visited.add(next); bq.enqueue(next); }
        }
    }
    return order;
}
console.log("BFS:", bfs("A").join(" -> "));

// Sliding window maximum - monotonic deque, O(n)
function maxSlidingWindow(nums, k) {
    const d = new Deque(), result = [];   // stores indexes, values decreasing
    nums.forEach((n, i) => {
        if (d.size && d.peekFirst() <= i - k) d.removeFirst();
        while (d.size && nums[d.peekLast()] < n) d.removeLast();
        d.addLast(i);
        if (i >= k - 1) result.push(nums[d.peekFirst()]);
    });
    return result;
}
console.log(maxSlidingWindow([1, 3, -1, -3, 5, 3, 6, 7], 3));
