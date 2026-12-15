/*
 * Topic: Polymorphism
 * Core idea: Java has compile-time polymorphism (overloading) and runtime
 * polymorphism (overriding). JavaScript only has the runtime kind: there is
 * no overloading (the last definition wins), so "overloading" is simulated
 * by checking arguments. On top of that, JS uses DUCK TYPING - any object
 * with the right method works, no shared parent class required.
 */

// Runtime polymorphism - method overriding
class Shape {
    area() {
        return 0;
    }
    describe() {
        return `${this.constructor.name} with area ${this.area().toFixed(2)}`;
    }
}
class Circle extends Shape {
    constructor(r) { super(); this.r = r; }
    area() { return Math.PI * this.r ** 2; }
}
class Rectangle extends Shape {
    constructor(w, h) { super(); this.w = w; this.h = h; }
    area() { return this.w * this.h; }
}
class Square extends Rectangle {
    constructor(side) { super(side, side); }
}

const shapes = [new Circle(2), new Rectangle(3, 4), new Square(5)];
for (const shape of shapes) {
    console.log(shape.describe());   // the right area() is chosen at runtime
}

// Total area - code written against the parent, works with any child
console.log(shapes.reduce((sum, s) => sum + s.area(), 0).toFixed(2));

// "Overloading" - a single function that inspects its arguments
function add(a, b) {
    if (Array.isArray(a)) return a.concat(b);
    if (typeof a === "string" || typeof b === "string") return `${a}${b}`;
    if (b === undefined) return a;
    return a + b;
}
console.log(add(2, 3), add("Hi ", "there"), add([1], [2]), add(7));

// Duplicate method definitions - the last one silently wins
class Printer {
    print(x) { return "one arg"; }
    print(x, y) { return "two args"; }
}
console.log(new Printer().print(1));   // "two args"

// Duck typing - no common parent class needed
const duck = { speak: () => "Quack" };
const robot = { speak: () => "Beep boop" };
class Dog { speak() { return "Woof"; } }
for (const thing of [duck, robot, new Dog()]) {
    console.log(thing.speak());
}

// Operator-like polymorphism through toString / valueOf
class Money {
    constructor(amount) { this.amount = amount; }
    valueOf() { return this.amount; }               // used in arithmetic / comparison
    toString() { return `Rs.${this.amount}`; }      // used in string contexts
}
const a = new Money(100), b = new Money(250);
console.log(a + b, a < b, `${a}`);

// Built-in polymorphism - the same method name on different types
console.log([1, 2].toString(), (255).toString(16), true.toString());
