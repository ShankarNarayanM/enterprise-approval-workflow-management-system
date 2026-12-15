/*
 * Topic: Abstraction
 * Core idea: JavaScript has no `abstract` keyword. The idiom is: check
 * `new.target` in the base constructor to block direct instantiation, and
 * make "abstract" methods throw until a subclass overrides them. The check
 * happens at RUNTIME - unlike Java, nothing stops the code from compiling.
 */

class Payment {
    constructor(amount) {
        // new.target is the class that `new` was called on
        if (new.target === Payment) {
            throw new TypeError("Payment is abstract - instantiate a subclass");
        }
        this.amount = amount;
    }

    // "Abstract" method - subclasses must override it
    process() {
        throw new Error(`${this.constructor.name} must implement process()`);
    }

    // Concrete template method - fixed steps, one step varies
    pay() {
        console.log(`--- Paying Rs.${this.amount} ---`);
        this.validate();
        console.log(this.process());
        console.log("Receipt generated");
    }

    validate() {
        if (this.amount <= 0) throw new RangeError("Amount must be positive");
    }
}

class CardPayment extends Payment {
    constructor(amount, cardNumber) {
        super(amount);
        this.cardNumber = cardNumber;
    }
    process() {
        return `Charged card ending ${this.cardNumber.slice(-4)}`;
    }
}

class UpiPayment extends Payment {
    constructor(amount, upiId) {
        super(amount);
        this.upiId = upiId;
    }
    process() {
        return `Collected via UPI from ${this.upiId}`;
    }
}

// Forgot to implement process()
class CashPayment extends Payment {}

// Callers use the abstraction, never the details
const payments = [new CardPayment(1500, "4111222233334444"), new UpiPayment(299, "dinesh@upi")];
payments.forEach(p => p.pay());

// Instantiating the abstract class fails at runtime
try {
    new Payment(100);
} catch (e) {
    console.log(e.message);
}

// Missing implementation surfaces only when called
try {
    new CashPayment(50).pay();
} catch (e) {
    console.log(e.message);
}

// Abstraction with plain functions - hide the HOW behind a simple WHAT
function createLogger(prefix) {
    const format = msg => `[${new Date().toISOString().slice(0, 10)}] ${prefix}: ${msg}`;
    return { log: msg => console.log(format(msg)) };   // only `log` is exposed
}
createLogger("APP").log("Abstraction keeps callers simple");
