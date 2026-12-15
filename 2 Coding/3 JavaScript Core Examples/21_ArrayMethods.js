/*
 * Topic: Array Higher-Order Methods (JavaScript's "Streams")
 * Core idea: where Java builds a Stream pipeline, JavaScript chains array
 * methods directly. Each step (map, filter, ...) builds a NEW full array
 * immediately - they are eager, not lazy like Java Streams. Fine for normal
 * data sizes; for huge data, prefer a single loop or reduce.
 */

const employees = [
    { name: "Asha", dept: "IT", salary: 72000, skills: ["Java", "React"] },
    { name: "Ravi", dept: "HR", salary: 45000, skills: ["Excel"] },
    { name: "Meena", dept: "IT", salary: 91000, skills: ["Node", "SQL"] },
    { name: "John", dept: "Sales", salary: 38000, skills: ["CRM"] },
    { name: "Priya", dept: "HR", salary: 52000, skills: ["Excel", "SQL"] },
];

// map(fn) | Array | Params: callback(item, index, array) | Returns: new array, same length | O(n)
console.log(employees.map(e => e.name));

// filter(fn) | Array | Params: predicate | Returns: new array, subset | O(n)
console.log(employees.filter(e => e.salary > 50000).map(e => e.name));

// reduce(fn, initial) | Array | Params: callback(acc, item), initial | Returns: single value | O(n)
const payroll = employees.reduce((total, e) => total + e.salary, 0);
console.log("Total payroll:", payroll);

// find / findLast / findIndex | Returns: first match (or undefined / -1) | O(n)
console.log(employees.find(e => e.dept === "HR").name, employees.findLast(e => e.dept === "HR").name);

// some / every | Returns: boolean, short-circuits | O(n)
console.log(employees.some(e => e.salary > 90000), employees.every(e => e.salary > 30000));

// flatMap(fn) - map then flatten one level
const allSkills = employees.flatMap(e => e.skills);
console.log([...new Set(allSkills)]);   // unique skills

// Grouping with reduce (like Collectors.groupingBy)
const byDept = employees.reduce((groups, e) => {
    (groups[e.dept] ??= []).push(e.name);
    return groups;
}, {});
console.log(byDept);

// Object.groupBy (Node 21+) - built-in grouping
const bands = Object.groupBy(employees, e => (e.salary >= 50000 ? "high" : "low"));
console.log(bands.high.map(e => e.name), bands.low.map(e => e.name));

// Counting per key
const countByDept = employees.reduce((acc, e) => {
    acc[e.dept] = (acc[e.dept] || 0) + 1;
    return acc;
}, {});
console.log(countByDept);

// Average, max via reduce
const avg = payroll / employees.length;
const topEarner = employees.reduce((best, e) => (e.salary > best.salary ? e : best));
console.log(avg.toFixed(0), topEarner.name);

// Sorting a copy, then taking the top 3 (like sorted().limit(3))
const top3 = employees.toSorted((a, b) => b.salary - a.salary).slice(0, 3).map(e => e.name);
console.log(top3);

// Chaining: IT department, salary + 10% raise, formatted
const itRaises = employees
    .filter(e => e.dept === "IT")
    .map(e => ({ ...e, salary: e.salary * 1.1 }))
    .map(e => `${e.name}: ${e.salary.toFixed(0)}`);
console.log(itRaises);

// Building a lookup object from an array (like Collectors.toMap)
const salaryByName = Object.fromEntries(employees.map(e => [e.name, e.salary]));
console.log(salaryByName.Meena);

// includes / indexOf with primitives, join to build a string
console.log(["a", "b", "c"].includes("b"), employees.map(e => e.name).join(", "));
