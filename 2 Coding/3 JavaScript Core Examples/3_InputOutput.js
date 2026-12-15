/*
 * Topic: Input / Output
 * Core idea: JavaScript has no built-in stdin API in the language itself -
 * the runtime provides it. In Node.js, output goes through console.*,
 * command-line input arrives in process.argv, and interactive input uses the
 * readline module (which is asynchronous, unlike Java's blocking Scanner).
 * Run: node 3_InputOutput.js Alice 25
 */

const readline = require("readline");

// console.log(...values) | console | Params: any number (Optional) | Returns: undefined
console.log("Hello, World!");
console.log("Multiple", "values", 1, true);

// Template literals - JS's string formatting (backticks + ${expression})
const name = "Dinesh", age = 28, salary = 55000.756;
console.log(`Name: ${name}, Age: ${age}, Salary: ${salary.toFixed(2)}`);

// padStart / padEnd - fixed-width columns (like printf("%-10s"))
console.log("Item".padEnd(10) + "Price".padStart(8));
console.log("Pen".padEnd(10) + "10.50".padStart(8));

// Other console methods
console.error("Goes to stderr");
console.table([{ id: 1, name: "Pen" }, { id: 2, name: "Book" }]);

// Command-line arguments - argv[0] is node, argv[1] is the script path
const args = process.argv.slice(2);
console.log("CLI args:", args);

// Number formatting with locale
console.log((1234567.891).toLocaleString("en-IN"));

// process.stdout.write - print WITHOUT a newline
process.stdout.write("No newline here... ");
process.stdout.write("continued\n");

// Interactive input with readline - async, the callback runs when the user hits Enter
// Skipped automatically when input is not a terminal (e.g. piped / CI)
if (process.stdin.isTTY) {
    const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
    rl.question("Enter your name: ", (userName) => {
        rl.question("Enter your age: ", (userAge) => {
            const parsedAge = Number(userAge);   // input is ALWAYS a string - convert it
            console.log(`Hello ${userName}, next year you will be ${parsedAge + 1}`);
            rl.close();
        });
    });
    console.log("(this line prints BEFORE you answer - readline does not block)");
}
