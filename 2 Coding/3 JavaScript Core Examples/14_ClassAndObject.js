/*
 * Topic: Class and Object
 * Core idea: in JavaScript you can create objects WITHOUT any class - an
 * object literal { } is just a bag of key/value pairs. The `class` keyword
 * (ES2015) is syntax over prototypes: methods live once on the prototype,
 * shared by all instances, while fields live on each instance.
 */

// Object literal - no class needed
const car = {
    brand: "Toyota",
    speed: 0,
    accelerate(amount) {          // method shorthand
        this.speed += amount;
        return this;              // returning this enables chaining
    },
};
car.accelerate(20).accelerate(10);
console.log(car.brand, car.speed);

// Objects are dynamic - add, update and delete properties at runtime
car.color = "Red";
car["model year"] = 2024;          // bracket notation for keys with spaces
delete car.color;
console.log(car);

// Class - a blueprint
class Student {
    // Public class field with a default value
    college = "SIST";

    constructor(name, marks) {
        this.name = name;
        this.marks = marks;
    }

    // Instance method (stored on Student.prototype)
    grade() {
        return this.marks >= 90 ? "A" : this.marks >= 75 ? "B" : "C";
    }

    // Controls how the object prints in template literals / string concat
    toString() {
        return `${this.name} (${this.marks}) - ${this.grade()}`;
    }
}

// Creating objects with `new`
const s1 = new Student("Dinesh", 92);
const s2 = new Student("Asha", 78);
console.log(`${s1}`);
console.log(String(s2));

// Methods are shared, not copied per object
console.log(s1.grade === s2.grade);

// typeof / instanceof
console.log(typeof Student, s1 instanceof Student);

// Reference semantics - two variables, one object
const alias = s1;
alias.marks = 60;
console.log(s1.marks);

// Comparing objects - === compares references, not contents
const a = { x: 1 }, b = { x: 1 };
console.log(a === b, JSON.stringify(a) === JSON.stringify(b));

// Array of objects
const students = [s1, s2, new Student("Ravi", 85)];
students.forEach(s => console.log(s.toString()));
