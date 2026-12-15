/*
 * Topic: Array
 * Core idea: a JavaScript array is dynamic (grows and shrinks), can hold
 * mixed types, and is an object with numeric keys - closer to Java's
 * ArrayList than to Java's fixed-size array. Many methods MUTATE the array
 * (push, pop, splice, sort, reverse); others return a NEW array (slice,
 * map, filter, concat, toSorted).
 */

const numbers = [40, 10, 30, 20];
console.log(numbers, numbers.length);

// Creating arrays
const zeros = new Array(5).fill(0);
const range = Array.from({ length: 5 }, (_, i) => i + 1);
console.log(zeros, range);

// Access / update | O(1)
console.log(numbers[0], numbers.at(-1));
numbers[1] = 15;

// push(item) / pop() - END of array | Returns: new length / removed item | O(1)
numbers.push(50);
console.log(numbers.pop());

// unshift(item) / shift() - START of array | O(n) - every element re-indexes
numbers.unshift(5);
console.log(numbers.shift());

// splice(start, deleteCount, ...items) | Array (mutates) | Returns: removed items | O(n)
numbers.splice(1, 1, 99, 98);    // remove 1 at index 1, insert 99, 98
console.log(numbers);

// slice(start, end) | Array | Params: Optional | Returns: new array (shallow copy) | O(k)
console.log(numbers.slice(1, 3));

// indexOf / includes / find / findIndex | O(n)
console.log(numbers.indexOf(30), numbers.includes(99));
console.log(numbers.find(n => n > 50), numbers.findIndex(n => n > 50));

// sort() - DEFAULT SORT IS ALPHABETICAL, even for numbers!
console.log([10, 9, 100, 1].sort());                 // [1, 10, 100, 9]
console.log([10, 9, 100, 1].sort((a, b) => a - b));  // numeric ascending
console.log([10, 9, 100, 1].sort((a, b) => b - a));  // numeric descending

// toSorted() / toReversed() - non-mutating versions (ES2023)
const original = [3, 1, 2];
console.log(original.toSorted(), original);

// reverse() / concat() / join()
console.log([1, 2, 3].reverse(), [1, 2].concat([3, 4]), [1, 2, 3].join(" | "));

// Copying - spread makes a SHALLOW copy
const copy = [...numbers];
copy[0] = -1;
console.log(numbers[0], copy[0]);

// Sum, max, min
const scores = [72, 95, 88, 61];
let sum = 0;
for (const sc of scores) sum += sc;
console.log(sum, Math.max(...scores), Math.min(...scores));

// 2D array (matrix)
const matrix = [[1, 2, 3], [4, 5, 6]];
for (const row of matrix) console.log(row.join(" "));
console.log(matrix[1][2]);

// Careful: new Array(3).fill([]) shares ONE inner array - use Array.from instead
const grid = Array.from({ length: 2 }, () => new Array(3).fill(0));
grid[0][0] = 1;
console.log(grid);

// flat() - flatten nested arrays
console.log([1, [2, [3, [4]]]].flat(Infinity));
