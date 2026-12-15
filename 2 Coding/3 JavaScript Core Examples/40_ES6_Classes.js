/*
 * Topic: ES6 - Classes vs ES5 Constructor Functions
 * Core idea: ES6 `class` is "syntactic sugar" - underneath it still uses
 * constructor functions and prototypes exactly like ES5. This file writes
 * the SAME model both ways so the mapping is visible: constructor ->
 * function, methods -> prototype, extends -> Object.create + call(),
 * static -> property on the function.
 */

// =============== ES5 ===============
function Es5Vehicle(brand, speed) {
    this.brand = brand;
    this.speed = speed;
}
Es5Vehicle.prototype.describe = function () {
    return this.brand + " runs at " + this.speed + " km/h";
};
Es5Vehicle.compare = function (a, b) {          // "static" method
    return a.speed - b.speed;
};

function Es5Car(brand, speed, doors) {
    Es5Vehicle.call(this, brand, speed);           // "super(...)"
    this.doors = doors;
}
Es5Car.prototype = Object.create(Es5Vehicle.prototype);   // "extends"
Es5Car.prototype.constructor = Es5Car;
Es5Car.prototype.describe = function () {                 // override + call parent
    return Es5Vehicle.prototype.describe.call(this) + " with " + this.doors + " doors";
};

var es5Car = new Es5Car("Maruti", 150, 4);
console.log(es5Car.describe());

// =============== ES6 ===============
class Vehicle {
    constructor(brand, speed) {
        this.brand = brand;
        this.speed = speed;
    }
    describe() {
        return `${this.brand} runs at ${this.speed} km/h`;
    }
    static compare(a, b) {
        return a.speed - b.speed;
    }
}

class Car extends Vehicle {
    constructor(brand, speed, doors) {
        super(brand, speed);
        this.doors = doors;
    }
    describe() {
        return `${super.describe()} with ${this.doors} doors`;
    }
}

const car = new Car("Hyundai", 170, 4);
console.log(car.describe());

// Proof that it is the same machinery
console.log(typeof Car);                                          // "function"
console.log(Object.getPrototypeOf(Car.prototype) === Vehicle.prototype);
console.log(Object.getOwnPropertyNames(Vehicle.prototype));       // methods live on the prototype
console.log([new Car("A", 90, 2), car].sort(Vehicle.compare).map(c => c.brand));

// What classes add on top of ES5
// 1. Must be called with new
try {
    Vehicle("x", 1);
} catch (e) {
    console.log(e.message);
}

// 2. Class bodies are always in strict mode, and class declarations are NOT hoisted
try {
    new Later();
} catch (e) {
    console.log(e.name + ": " + e.message);
}
class Later {}

// 3. Methods are non-enumerable (won't show in for...in)
for (const key in car) process.stdout.write(key + " ");
console.log();

// 4. Getters / setters and static members read cleanly
class Temperature {
    static #count = 0;              // private static (ES2022)
    #celsius;                       // private field (ES2022)
    constructor(c) { this.#celsius = c; Temperature.#count++; }
    get fahrenheit() { return this.#celsius * 9 / 5 + 32; }
    set fahrenheit(f) { this.#celsius = (f - 32) * 5 / 9; }
    static get created() { return Temperature.#count; }
}
const t = new Temperature(25);
console.log(t.fahrenheit);
t.fahrenheit = 212;
console.log(t.fahrenheit, Temperature.created);

// 5. Extending built-ins works properly (it was broken in ES5)
class ValidationError extends Error {
    constructor(field) {
        super(`${field} is invalid`);
        this.name = "ValidationError";
    }
}
const err = new ValidationError("email");
console.log(err instanceof Error, err.name, err.message);
