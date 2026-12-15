/*
 * Topic: LinkedList (custom implementation)
 * Core idea: JavaScript has no built-in LinkedList. You build one from node
 * objects that hold a value and a reference to the next node. Insert/remove
 * at the head is O(1) (an array's unshift/shift is O(n)), but reaching the
 * i-th element is O(n) because you must walk the chain. This structure is a
 * staple of DSA interviews.
 */

class Node {
    constructor(value, next = null) {
        this.value = value;
        this.next = next;
    }
}

class LinkedList {
    head = null;
    tail = null;
    size = 0;

    // addFirst(value) | O(1)
    addFirst(value) {
        this.head = new Node(value, this.head);
        if (!this.tail) this.tail = this.head;
        this.size++;
    }

    // addLast(value) | O(1) - thanks to the tail pointer
    addLast(value) {
        const node = new Node(value);
        if (!this.head) this.head = this.tail = node;
        else this.tail = this.tail.next = node;
        this.size++;
    }

    // removeFirst() | Returns: removed value or undefined | O(1)
    removeFirst() {
        if (!this.head) return undefined;
        const value = this.head.value;
        this.head = this.head.next;
        if (!this.head) this.tail = null;
        this.size--;
        return value;
    }

    // get(index) | O(n) - must walk from the head
    get(index) {
        let current = this.head;
        for (let i = 0; i < index && current; i++) current = current.next;
        return current?.value;
    }

    // remove(value) - first occurrence | O(n)
    remove(value) {
        if (!this.head) return false;
        if (this.head.value === value) return this.removeFirst() !== undefined;
        let prev = this.head;
        while (prev.next && prev.next.value !== value) prev = prev.next;
        if (!prev.next) return false;
        if (prev.next === this.tail) this.tail = prev;
        prev.next = prev.next.next;
        this.size--;
        return true;
    }

    // reverse() in place | O(n) - classic interview question
    reverse() {
        let prev = null, current = this.head;
        this.tail = this.head;
        while (current) {
            const next = current.next;
            current.next = prev;
            prev = current;
            current = next;
        }
        this.head = prev;
    }

    // Generator makes the list iterable: for...of, spread, Array.from
    *[Symbol.iterator]() {
        for (let node = this.head; node; node = node.next) yield node.value;
    }

    toString() {
        return [...this].join(" -> ") || "(empty)";
    }
}

const list = new LinkedList();
list.addLast(20);
list.addLast(30);
list.addFirst(10);
list.addLast(40);
console.log(list.toString(), "| size:", list.size);

console.log(list.get(2));
console.log(list.remove(30), list.toString());
console.log(list.removeFirst(), list.toString());

list.reverse();
console.log("Reversed:", list.toString());

// Iterable thanks to Symbol.iterator
for (const v of list) console.log(v);
console.log(Math.max(...list));

// Find the middle with slow/fast pointers - O(n), one pass
const nums = new LinkedList();
[1, 2, 3, 4, 5].forEach(n => nums.addLast(n));
let slow = nums.head, fast = nums.head;
while (fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;
}
console.log("Middle:", slow.value);
