/*
 * Topic: Constructors
 * Core idea: a class has at most ONE constructor - JavaScript has no
 * constructor overloading. Different ways of creating an object are handled
 * with default parameters, an options object, or static factory methods.
 * Before classes existed, any regular function called with `new` acted as a
 * constructor, and that still works.
 */

class Product {
    constructor(name, price = 0, category = "General") {
        this.name = name;
        this.price = price;
        this.category = category;
    }
}
// Default parameters replace overloaded constructors
console.log(new Product("Pen"));
console.log(new Product("Laptop", 55000, "Electronics"));

// Options-object constructor - readable when there are many parameters
class Order {
    constructor({ id, quantity = 1, express = false } = {}) {
        this.id = id;
        this.quantity = quantity;
        this.express = express;
    }
}
console.log(new Order({ id: 101, express: true }));

// Static factory methods - named alternatives to overloading
class Point {
    constructor(x, y) {
        this.x = x;
        this.y = y;
    }
    static origin() {
        return new Point(0, 0);
    }
    static fromArray([x, y]) {
        return new Point(x, y);
    }
}
console.log(Point.origin(), Point.fromArray([3, 4]));

// Copy constructor equivalent
class Employee {
    constructor(name, skills = []) {
        this.name = name;
        this.skills = skills;
    }
    static copyOf(other) {
        return new Employee(other.name, [...other.skills]);   // deep-copy the array
    }
}
const e1 = new Employee("Asha", ["Java"]);
const e2 = Employee.copyOf(e1);
e2.skills.push("React");
console.log(e1.skills, e2.skills);

// Constructor validation
class Account {
    constructor(balance) {
        if (balance < 0) throw new RangeError("Balance cannot be negative");
        this.balance = balance;
    }
}
try {
    new Account(-100);
} catch (e) {
    console.log(e.message);
}

// Static counter shared by all instances
class Ticket {
    static count = 0;
    constructor() {
        Ticket.count++;
        this.number = Ticket.count;
    }
}
new Ticket(); new Ticket();
console.log("Tickets issued:", Ticket.count);

// Pre-ES6 constructor function - still common in older code
function Book(title) {
    this.title = title;
}
Book.prototype.describe = function () {
    return "Book: " + this.title;
};
console.log(new Book("Clean Code").describe());

// Calling a class without `new` is an error
try {
    Product("Oops");
} catch (e) {
    console.log(e.name + ": " + e.message);
}
