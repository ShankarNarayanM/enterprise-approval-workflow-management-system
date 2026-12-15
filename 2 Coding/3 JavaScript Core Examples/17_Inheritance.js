/*
 * Topic: Inheritance
 * Core idea: `extends` builds a PROTOTYPE CHAIN - when a property isn't found
 * on an object, JS looks it up on its prototype, then that prototype's
 * prototype, and so on. A subclass constructor MUST call super() before it
 * touches `this`. Like Java, only single inheritance is allowed (mixins
 * cover the rest - see 20_Mixins.js).
 */

class Employee {
    constructor(name, salary) {
        this.name = name;
        this.salary = salary;
    }
    work() {
        return `${this.name} is working`;
    }
    annualSalary() {
        return this.salary * 12;
    }
    toString() {
        return `${this.constructor.name}: ${this.name}`;
    }
}

// Single inheritance
class Manager extends Employee {
    constructor(name, salary, teamSize) {
        super(name, salary);          // must come before using `this`
        this.teamSize = teamSize;
    }
    // Overriding + calling the parent's version via super.method()
    annualSalary() {
        return super.annualSalary() + 50000;   // bonus
    }
    conductMeeting() {
        return `${this.name} is meeting a team of ${this.teamSize}`;
    }
}

// Multilevel inheritance
class SeniorManager extends Manager {
    annualSalary() {
        return Math.round(super.annualSalary() * 1.1);
    }
}

// Hierarchical inheritance - two children of the same parent
class Developer extends Employee {
    constructor(name, salary, language) {
        super(name, salary);
        this.language = language;
    }
    work() {
        return `${super.work()} in ${this.language}`;
    }
}

const m = new Manager("Ravi", 80000, 6);
const sm = new SeniorManager("Meena", 120000, 20);
const d = new Developer("Asha", 70000, "JavaScript");

console.log(m.work());          // inherited
console.log(m.conductMeeting());
console.log(m.annualSalary(), sm.annualSalary());
console.log(d.work());
console.log(`${sm}`);           // toString inherited, constructor.name is dynamic

// instanceof walks the whole chain
console.log(sm instanceof SeniorManager, sm instanceof Manager, sm instanceof Employee);
console.log(d instanceof Manager);

// The prototype chain made visible
console.log(Object.getPrototypeOf(sm) === SeniorManager.prototype);
console.log(Object.getPrototypeOf(SeniorManager.prototype) === Manager.prototype);

// Own vs inherited properties
console.log(Object.hasOwn(m, "teamSize"), Object.hasOwn(m, "work"));

// Static members are inherited too
class Shape {
    static describe() {
        return `I am ${this.name}`;
    }
}
class Circle extends Shape {}
console.log(Circle.describe());

// Extending built-ins
class Stack extends Array {
    peek() {
        return this[this.length - 1];
    }
}
const st = new Stack();
st.push(1, 2, 3);
console.log(st.peek(), st.length);
