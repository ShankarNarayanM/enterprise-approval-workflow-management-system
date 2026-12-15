/*
 * Topic: Encapsulation
 * Core idea: JavaScript has no private/protected keywords - instead, fields
 * whose names start with # are truly private (enforced by the engine, a
 * SyntaxError to access from outside). Getters and setters expose them in a
 * controlled way. The older techniques were closures and the "_underscore"
 * naming convention, which is only a hint, not protection.
 */

class BankAccount {
    // Private fields - must be declared in the class body
    #balance = 0;
    #pin;

    constructor(owner, pin) {
        this.owner = owner;     // public
        this.#pin = pin;
    }

    // Getter - read like a property: account.balance
    get balance() {
        return this.#balance;
    }

    deposit(amount) {
        if (amount <= 0) throw new RangeError("Deposit must be positive");
        this.#balance += amount;
    }

    withdraw(amount, pin) {
        if (!this.#isPinValid(pin)) return console.log("Invalid PIN");
        if (amount > this.#balance) return console.log("Insufficient balance");
        this.#balance -= amount;
    }

    // Private method
    #isPinValid(pin) {
        return pin === this.#pin;
    }
}

const account = new BankAccount("Dinesh", 1234);
account.deposit(5000);
account.withdraw(1000, 1111);
account.withdraw(1000, 1234);
console.log(account.balance);

// Getter only, no setter: the assignment is silently ignored here
// (in strict mode / ES modules it throws a TypeError instead)
account.balance = 1_000_000;
console.log(account.balance);
// account.#balance  -> SyntaxError, cannot even be written outside the class
console.log(Object.keys(account));   // private fields are invisible

// Getter + setter with validation
class Student {
    #age;
    constructor(name, age) {
        this.name = name;
        this.age = age;   // goes through the setter
    }
    get age() {
        return this.#age;
    }
    set age(value) {
        if (value < 0 || value > 120) throw new RangeError("Invalid age: " + value);
        this.#age = value;
    }
}
const s = new Student("Asha", 20);
s.age = 21;
console.log(s.name, s.age);
try {
    s.age = -5;
} catch (e) {
    console.log(e.message);
}

// Closure-based encapsulation - works without classes
function createCounter() {
    let count = 0;   // unreachable from outside
    return {
        increment: () => ++count,
        get value() { return count; },
    };
}
const counter = createCounter();
counter.increment(); counter.increment();
console.log(counter.value, counter.count);

// Object.freeze - make an object read-only (shallow)
const settings = Object.freeze({ theme: "dark" });
settings.theme = "light";   // silently ignored
console.log(settings.theme);
