/*
 * Topic: Conditional Statements
 * Core idea: the syntax matches Java, but the condition does NOT have to be
 * a boolean. Any value is converted using truthy/falsy rules. The only falsy
 * values are: false, 0, -0, 0n, "", null, undefined and NaN - everything
 * else (including [] and {}) is truthy.
 */

const marks = 78;

// if / else if / else
if (marks >= 90) {
    console.log("Grade A");
} else if (marks >= 75) {
    console.log("Grade B");
} else if (marks >= 50) {
    console.log("Grade C");
} else {
    console.log("Fail");
}

// Nested if
const age = 22, hasLicense = true;
if (age >= 18) {
    if (hasLicense) console.log("Can drive");
    else console.log("Get a license first");
}

// Truthy / falsy checks
const username = "";
if (!username) console.log("Username is empty");
if ([]) console.log("An empty array is TRUTHY - check .length instead");
const items = [];
if (items.length === 0) console.log("No items");

// Ternary - an expression, so it can be assigned
const status = marks >= 50 ? "Pass" : "Fail";
console.log(status);

// switch uses STRICT equality (===) and falls through without break
const day = 3;
switch (day) {
    case 1: console.log("Monday"); break;
    case 2: console.log("Tuesday"); break;
    case 3: console.log("Wednesday"); break;
    default: console.log("Other day");
}

// Intentional fall-through - grouping cases
const month = "Feb";
switch (month) {
    case "Dec":
    case "Jan":
    case "Feb":
        console.log("Winter");
        break;
    default:
        console.log("Not winter");
}

// switch(true) - range checks in switch form
switch (true) {
    case marks >= 90: console.log("Excellent"); break;
    case marks >= 75: console.log("Very good"); break;
    default: console.log("Keep going");
}

// Object lookup - a clean alternative to long if/switch chains
const discountByTier = { gold: 20, silver: 10, bronze: 5 };
const tier = "silver";
console.log("Discount:", discountByTier[tier] ?? 0, "%");

// Short-circuit as a guard
const isLoggedIn = true;
isLoggedIn && console.log("Welcome back!");

// Even / odd and leap year
const n = 7;
console.log(n % 2 === 0 ? "Even" : "Odd");
const year = 2024;
const isLeap = (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
console.log(year, isLeap ? "is a leap year" : "is not a leap year");
