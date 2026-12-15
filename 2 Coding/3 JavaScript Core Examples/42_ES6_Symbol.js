/*
 * Topic: ES6 - Symbol
 * Core idea: Symbol is a primitive type added in ES6 whose values are
 * always UNIQUE - two symbols are never equal, even with the same
 * description. They are used as object keys that can never clash with other
 * keys, and "well-known symbols" (Symbol.iterator, Symbol.toPrimitive ...)
 * let your objects plug into built-in language behaviour.
 */

// Creating symbols - the description is only a label for debugging
const id1 = Symbol("id");
const id2 = Symbol("id");
console.log(typeof id1, id1 === id2, id1.toString(), id1.description);

// Symbols as property keys - must use [] (computed) syntax
const ID = Symbol("id");
const user = { name: "Asha", [ID]: 101 };
user[ID] = 202;
console.log(user[ID]);

// Symbol keys are hidden from normal enumeration and JSON
console.log(Object.keys(user), JSON.stringify(user));
for (const key in user) console.log("for...in sees:", key);
console.log(Object.getOwnPropertySymbols(user));   // but not truly private
console.log(Reflect.ownKeys(user));

// Use case: attach metadata to objects you don't own without name collisions
const library = { version: "1.0" };
const myTag = Symbol("myApp.tag");
library[myTag] = "checked";
library.tag = "library's own tag";   // no clash with ours
console.log(library[myTag], library.tag);

// Use case: enum-like constants that can't be faked with plain strings
const Status = Object.freeze({
    ACTIVE: Symbol("active"),
    BLOCKED: Symbol("blocked"),
});
function canLogin(status) {
    return status === Status.ACTIVE;
}
console.log(canLogin(Status.ACTIVE), canLogin("active"));   // the string doesn't match

// Global symbol registry - Symbol.for returns the SAME symbol for the same key, across files
const s1 = Symbol.for("app.config");
const s2 = Symbol.for("app.config");
console.log(s1 === s2, Symbol.keyFor(s1));

// ---------- Well-known symbols: customise built-in behaviour ----------

// Symbol.iterator - make an object work with for...of and spread
class Playlist {
    constructor(...songs) { this.songs = songs; }
    *[Symbol.iterator]() { yield* this.songs; }
}
console.log([...new Playlist("Song A", "Song B")]);

// Symbol.toPrimitive - control conversion to number / string
const price = {
    amount: 499,
    [Symbol.toPrimitive](hint) {
        return hint === "number" ? this.amount : `Rs.${this.amount}`;
    },
};
console.log(+price, `${price}`, price * 2);

// Symbol.toStringTag - customise Object.prototype.toString output
class Invoice {
    get [Symbol.toStringTag]() { return "Invoice"; }
}
console.log(Object.prototype.toString.call(new Invoice()));

// Symbol.hasInstance - customise instanceof
class Even {
    static [Symbol.hasInstance](n) { return Number.isInteger(n) && n % 2 === 0; }
}
console.log(4 instanceof Even, 7 instanceof Even);

// Symbols can't be implicitly converted to strings
try {
    console.log("id: " + id1);
} catch (e) {
    console.log(e.name + ": " + e.message);
}
