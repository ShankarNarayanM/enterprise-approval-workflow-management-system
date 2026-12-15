/*
 * Topic: Exception Handling
 * Core idea: JavaScript has no checked exceptions - nothing forces a caller
 * to handle an error, and `throw` can throw ANY value (always throw Error
 * objects). One catch block catches everything, so you branch on
 * `instanceof` inside it. Asynchronous errors (Promises) need .catch() or
 * try/catch around await - a plain try/catch won't see them.
 */

// Custom error class - extend Error
class InsufficientBalanceError extends Error {
    constructor(message, shortBy) {
        super(message);
        this.name = "InsufficientBalanceError";
        this.shortBy = shortBy;
    }
}

function withdraw(balance, amount) {
    if (amount > balance) {
        throw new InsufficientBalanceError(`Cannot withdraw ${amount} from balance ${balance}`, amount - balance);
    }
    console.log("Withdrawal successful");
}

// Division by zero does NOT throw in JS - it gives Infinity
console.log(10 / 0);

// Parsing failure does not throw either - it gives NaN, so validate explicitly
const parsed = Number("abc");
if (Number.isNaN(parsed)) console.log("Invalid number format");

// Errors that DO throw: TypeError, ReferenceError, SyntaxError (from JSON.parse), RangeError
try {
    const user = null;
    console.log(user.name);
} catch (e) {
    console.log(e.name + ": " + e.message);
}

try {
    JSON.parse("{bad json}");
} catch (e) {
    console.log("Caught:", e.name);
}

// Branching on error type - JS has a single catch, no multi-catch syntax
function risky(kind) {
    if (kind === 1) undefinedFunction();
    if (kind === 2) new Array(-1);
}
for (const kind of [1, 2]) {
    try {
        risky(kind);
    } catch (e) {
        if (e instanceof ReferenceError) console.log("Reference problem");
        else if (e instanceof RangeError) console.log("Range problem");
        else throw e;   // rethrow what you can't handle
    }
}

// finally always runs
try {
    console.log(10 / 2);
} finally {
    console.log("Execution completed");
}

// Handling a custom error
try {
    withdraw(1000, 1500);
} catch (e) {
    if (e instanceof InsufficientBalanceError) {
        console.log(e.message, "| short by", e.shortBy);
    }
}

// Error cause - wrap a low-level error with context (ES2022)
try {
    try {
        JSON.parse("");
    } catch (inner) {
        throw new Error("Failed to load config", { cause: inner });
    }
} catch (e) {
    console.log(e.message, "<- caused by", e.cause.name);
}

// Async errors - caught with .catch() (or try/catch + await)
Promise.reject(new Error("Network down"))
    .catch(e => console.log("Async error handled:", e.message));

// Validation by throwing
function setAge(age) {
    if (age < 0) throw new RangeError("Age cannot be negative");
    return age;
}
try {
    setAge(-5);
} catch (e) {
    console.log(e.name + ": " + e.message);
}
