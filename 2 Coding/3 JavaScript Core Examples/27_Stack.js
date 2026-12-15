/*
 * Topic: Stack (LIFO)
 * Core idea: JavaScript has no Stack class - a plain array IS a stack.
 * push() and pop() both work at the END of the array, so both are O(1).
 * Wrap it in a class when you want a clean API and protection from misuse.
 */

// Array as a stack
const stack = [];
stack.push(10);
stack.push(20);
stack.push(30);
console.log(stack);

// peek - look at the top without removing
console.log(stack.at(-1));

// pop() | Array | Returns: removed item, or undefined if empty | O(1)
console.log(stack.pop(), stack);
console.log(stack.length === 0 ? "empty" : "not empty");

// A Stack class with a clear API
class Stack {
    #items = [];
    push(item) { this.#items.push(item); return this; }
    pop() {
        if (this.isEmpty()) throw new Error("Stack underflow");
        return this.#items.pop();
    }
    peek() { return this.#items.at(-1); }
    isEmpty() { return this.#items.length === 0; }
    get size() { return this.#items.length; }
    toString() { return `[${this.#items.join(", ")}] <- top`; }
}

const s = new Stack().push("a").push("b").push("c");
console.log(s.toString(), s.size);
console.log(s.pop(), s.peek());
try {
    new Stack().pop();
} catch (e) {
    console.log(e.message);
}

// Balanced brackets - the classic stack problem
function isBalanced(expr) {
    const pairs = { ")": "(", "]": "[", "}": "{" };
    const st = [];
    for (const ch of expr) {
        if ("([{".includes(ch)) st.push(ch);
        else if (ch in pairs) {
            if (st.pop() !== pairs[ch]) return false;
        }
    }
    return st.length === 0;
}
console.log(isBalanced("{[()()]}"), isBalanced("([)]"), isBalanced("(("));

// Reverse a string with a stack
const word = "stack";
const chars = [...word];
let reversed = "";
while (chars.length) reversed += chars.pop();
console.log(reversed);

// Evaluate postfix expression: "2 3 + 4 *" = 20
function evalPostfix(expr) {
    const st = [];
    for (const token of expr.split(" ")) {
        if (!isNaN(token)) { st.push(Number(token)); continue; }
        const b = st.pop(), a = st.pop();
        st.push({ "+": a + b, "-": a - b, "*": a * b, "/": a / b }[token]);
    }
    return st.pop();
}
console.log(evalPostfix("2 3 + 4 *"));

// Next greater element - monotonic stack, O(n)
function nextGreater(arr) {
    const result = new Array(arr.length).fill(-1);
    const st = [];   // holds indexes
    arr.forEach((value, i) => {
        while (st.length && arr[st.at(-1)] < value) result[st.pop()] = value;
        st.push(i);
    });
    return result;
}
console.log(nextGreater([4, 5, 2, 10, 8]));

// Undo history
const history = [];
["type A", "type B", "bold"].forEach(action => history.push(action));
console.log("Undo:", history.pop(), "| remaining:", history);
