/*
 * Topic: File Handling (Node.js)
 * Core idea: the browser has no file system access - file I/O comes from
 * Node's built-in `fs` module. Every operation exists in three flavours:
 * synchronous (readFileSync - blocks, simple for scripts), callback
 * (readFile) and Promise-based (fs.promises - preferred in real apps).
 */

const fs = require("fs");
const path = require("path");

const file = path.join(__dirname, "students.txt");

// writeFileSync(path, data) | fs | Params: 2 Required | Returns: undefined - creates or OVERWRITES
fs.writeFileSync(file, "Dinesh,85\nAsha,92\n");
console.log("File written");

// appendFileSync(path, data) - adds to the end
fs.appendFileSync(file, "Ravi,78\n");

// existsSync(path) | fs | Returns: boolean
console.log("Exists:", fs.existsSync(file));

// readFileSync(path, encoding) - without "utf8" you get a raw Buffer
const content = fs.readFileSync(file, "utf8");
console.log(content);

// Process line by line
const lines = content.trim().split("\n");
for (const line of lines) {
    const [name, marks] = line.split(",");
    console.log(`${name} scored ${Number(marks)}`);
}

// statSync - file metadata
const stats = fs.statSync(file);
console.log("Size in bytes:", stats.size, "| isFile:", stats.isFile());

// Reading a missing file throws - handle the error code
try {
    fs.readFileSync(path.join(__dirname, "missing.txt"), "utf8");
} catch (e) {
    console.log("Error code:", e.code);   // ENOENT = no such file
}

// JSON - the usual way to persist structured data
const jsonFile = path.join(__dirname, "config.json");
fs.writeFileSync(jsonFile, JSON.stringify({ theme: "dark", fontSize: 14 }, null, 2));
const config = JSON.parse(fs.readFileSync(jsonFile, "utf8"));
console.log(config.theme);

// Directories - readdirSync lists entries
const jsFiles = fs.readdirSync(__dirname).filter(f => f.endsWith(".js"));
console.log("JS files in this folder:", jsFiles.length);

// Promise-based API with async/await (non-blocking)
async function asyncDemo() {
    await fs.promises.appendFile(file, "Meena,88\n");
    const data = await fs.promises.readFile(file, "utf8");
    console.log("Lines after async append:", data.trim().split("\n").length);

    // unlink - delete files (cleanup)
    await fs.promises.unlink(file);
    await fs.promises.unlink(jsonFile);
    console.log("Cleanup done, exists now?", fs.existsSync(file));
}
asyncDemo().catch(err => console.error(err));
