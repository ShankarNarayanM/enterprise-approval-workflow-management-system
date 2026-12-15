/*
 * Topic: `this` and Function Binding
 * Core idea: in Java, `this` always means the current object. In JavaScript,
 * `this` in a regular function is decided by HOW the function is CALLED, not
 * where it is written. Arrow functions are the exception - they have no
 * `this` of their own and use the surrounding one. call / apply / bind let
 * you set `this` explicitly.
 */

const user = {
    name: "Asha",
    greet() {
        return `Hi, I am ${this?.name}`;
    },
};

// Rule 1: method call obj.fn() -> this = obj
console.log(user.greet());

// Rule 2: plain call fn() -> this = undefined (strict / class code) or globalThis (sloppy)
const detached = user.greet;
console.log(detached());   // the method lost its object

// Rule 3: explicit - call(thisArg, ...args) / apply(thisArg, [args])
function introduce(greeting, punctuation) {
    return `${greeting}, I am ${this.name}${punctuation}`;
}
const ravi = { name: "Ravi" };
console.log(introduce.call(ravi, "Hello", "!"));
console.log(introduce.apply(ravi, ["Hey", "?"]));

// bind(thisArg) -> returns a NEW function with `this` permanently fixed
const boundGreet = user.greet.bind(user);
console.log(boundGreet());

// bind can also pre-fill arguments (partial application)
const sayHello = introduce.bind(ravi, "Hello");
console.log(sayHello("."));

// Rule 4: `new` -> this = the newly created object
function Person(name) {
    this.name = name;
}
console.log(new Person("Meena").name);

// The classic bug - losing `this` when passing a method as a callback
class Counter {
    count = 0;
    increment() {
        this.count++;
        return this.count;
    }
    // Arrow function as a class field - `this` is bound to the instance forever
    safeIncrement = () => {
        this.count++;
        return this.count;
    };
}
const c = new Counter();
const callLater = fn => fn();
try {
    callLater(c.increment);              // `this` is undefined inside class code
} catch (e) {
    console.log("Lost this:", e.message);
}
console.log(callLater(c.increment.bind(c)));   // fix 1: bind
console.log(callLater(() => c.increment()));   // fix 2: wrap in an arrow
console.log(callLater(c.safeIncrement));       // fix 3: arrow class field

// Arrow functions inherit `this` from where they are defined
const team = {
    name: "Dev Team",
    members: ["Asha", "Ravi"],
    list() {
        return this.members.map(m => `${m} (${this.name})`);   // arrow sees team's `this`
    },
};
console.log(team.list());

// ...which is why arrows make poor object methods
const broken = {
    name: "Broken",
    greet: () => `I am ${this?.name}`,   // `this` here is the module's, not `broken`
};
console.log(broken.greet());

// Method borrowing - reuse a method on another object
const numbersLike = { 0: "a", 1: "b", length: 2 };
console.log(Array.prototype.join.call(numbersLike, "+"));

// globalThis - the global object in every environment (window in browsers, global in Node)
console.log(typeof globalThis.setTimeout);
