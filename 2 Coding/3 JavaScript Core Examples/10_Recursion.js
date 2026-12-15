/*
 * Topic: Recursion
 * Core idea: a function that calls itself must have a BASE CASE that stops
 * the calls. JavaScript engines generally do not optimize tail calls, so
 * deep recursion (~10,000+ frames) throws "RangeError: Maximum call stack
 * size exceeded" - convert to a loop or use memoization when depth is large.
 */

// Factorial
function factorial(n) {
    if (n <= 1) return 1;          // base case
    return n * factorial(n - 1);   // recursive case
}
console.log(factorial(5));

// Fibonacci - naive version is O(2^n)
function fib(n) {
    if (n < 2) return n;
    return fib(n - 1) + fib(n - 2);
}
console.log(fib(10));

// Fibonacci with memoization - O(n)
function fibMemo(n, memo = new Map()) {
    if (n < 2) return n;
    if (memo.has(n)) return memo.get(n);
    const result = fibMemo(n - 1, memo) + fibMemo(n - 2, memo);
    memo.set(n, result);
    return result;
}
console.log(fibMemo(50));   // instant - naive fib(50) would take minutes

// Sum of digits
function sumDigits(n) {
    if (n === 0) return 0;
    return (n % 10) + sumDigits(Math.floor(n / 10));
}
console.log(sumDigits(12345));

// Reverse a string
function reverse(str) {
    if (str === "") return "";
    return reverse(str.slice(1)) + str[0];
}
console.log(reverse("hello"));

// Power - fast exponentiation O(log n)
function pow(base, exp) {
    if (exp === 0) return 1;
    const half = pow(base, Math.floor(exp / 2));
    return exp % 2 === 0 ? half * half : half * half * base;
}
console.log(pow(2, 10));

// Binary search - recursive
function binarySearch(arr, target, low = 0, high = arr.length - 1) {
    if (low > high) return -1;
    const mid = Math.floor((low + high) / 2);
    if (arr[mid] === target) return mid;
    return arr[mid] < target
        ? binarySearch(arr, target, mid + 1, high)
        : binarySearch(arr, target, low, mid - 1);
}
console.log(binarySearch([1, 3, 5, 7, 9, 11], 7));

// Flatten a nested array - recursion on tree-shaped data
function flatten(arr) {
    const result = [];
    for (const item of arr) {
        if (Array.isArray(item)) result.push(...flatten(item));
        else result.push(item);
    }
    return result;
}
console.log(flatten([1, [2, [3, [4, 5]]], 6]));

// Stack overflow demo
try {
    (function infinite() { infinite(); })();
} catch (e) {
    console.log(e.name + ": " + e.message);
}
