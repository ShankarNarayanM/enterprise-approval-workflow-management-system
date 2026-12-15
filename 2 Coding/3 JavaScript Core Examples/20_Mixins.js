/*
 * Topic: Interfaces -> Mixins & Duck Typing
 * Core idea: JavaScript has no `interface` keyword. A "contract" is just an
 * expectation that an object has certain methods (duck typing), checked at
 * runtime if needed. To share behaviour across unrelated classes - what Java
 * does with multiple interfaces / default methods - JS uses MIXINS: functions
 * that copy or layer methods onto a class.
 */

// Mixin as a class factory: takes a base class, returns an extended one
const Serializable = Base => class extends Base {
    serialize() {
        return JSON.stringify(this);
    }
};

const Comparable = Base => class extends Base {
    compareTo(other) {
        return this.value() - other.value();   // relies on value() - the "contract"
    }
};

class Entity {
    constructor(id) {
        this.id = id;
    }
}

// "implements" multiple behaviours by composing mixins
class Product extends Serializable(Comparable(Entity)) {
    constructor(id, name, price) {
        super(id);
        this.name = name;
        this.price = price;
    }
    value() {
        return this.price;
    }
}

const p1 = new Product(1, "Pen", 20);
const p2 = new Product(2, "Book", 350);
console.log(p1.serialize());
console.log(p1.compareTo(p2) < 0 ? "Pen is cheaper" : "Book is cheaper");
console.log(p1 instanceof Entity);

// Object mixin with Object.assign - copies methods onto a prototype
const Flyable = {
    fly() { return `${this.name} is flying`; },
};
const Swimmable = {
    swim() { return `${this.name} is swimming`; },
};
class Duck {
    constructor(name) { this.name = name; }
}
Object.assign(Duck.prototype, Flyable, Swimmable);
const duck = new Duck("Donald");
console.log(duck.fly(), "|", duck.swim());

// Runtime "interface check" - verify required methods exist
function implementsAll(obj, ...methods) {
    return methods.every(m => typeof obj[m] === "function");
}
console.log(implementsAll(duck, "fly", "swim"), implementsAll(duck, "fly", "drive"));

// Duck typing in practice - anything with .speak() is accepted
function makeItTalk(speaker) {
    if (typeof speaker.speak !== "function") throw new TypeError("Must implement speak()");
    return speaker.speak();
}
console.log(makeItTalk({ speak: () => "Hello from a plain object" }));
try {
    makeItTalk({});
} catch (e) {
    console.log(e.message);
}

// Symbols as built-in "interfaces": implement Symbol.iterator to become iterable
class Countdown {
    constructor(from) { this.from = from; }
    *[Symbol.iterator]() {
        for (let i = this.from; i > 0; i--) yield i;
    }
}
console.log([...new Countdown(5)]);
