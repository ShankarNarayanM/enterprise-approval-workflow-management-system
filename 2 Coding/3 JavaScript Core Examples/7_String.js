/*
 * Topic: String
 * Core idea: strings are immutable primitives (like Java's String) - every
 * method returns a NEW string. There is no char type: indexing returns a
 * 1-length string. Compare with === directly; there is no .equals().
 */

const text = "  Hello JavaScript World  ";
const s = text.trim();

// trim() / trimStart() / trimEnd() | String | Params: None | Returns: string | O(n)
console.log(`[${s}]`);

// length is a property, not a method | O(1)
console.log(s.length);

// at(index) / [index] / charAt(index) | String | Params: index (Required) | Returns: string | O(1)
console.log(s[0], s.at(-1), s.charAt(6));   // at() supports negative indexes

// charCodeAt(index) / String.fromCharCode(code) - character <-> number
console.log(s.charCodeAt(0), String.fromCharCode(97));

// toUpperCase() / toLowerCase() | String | Params: None | Returns: string | O(n)
console.log(s.toUpperCase(), s.toLowerCase());

// slice(start, end) | String | Params: start (Required), end (Optional) | Returns: string | O(k)
console.log(s.slice(6, 16), s.slice(-5));

// substring(start, end) - like slice, but negative indexes become 0
console.log(s.substring(0, 5));

// indexOf / lastIndexOf / includes / startsWith / endsWith | Params: search (Required) | O(n*m)
console.log(s.indexOf("o"), s.lastIndexOf("o"), s.includes("Script"));
console.log(s.startsWith("Hello"), s.endsWith("World"));

// split(separator) | String | Params: separator (Optional) | Returns: array | O(n)
const words = s.split(" ");
console.log(words);

// join(separator) | Array | Params: separator (Optional) | Returns: string | O(n)
console.log(words.join("-"));

// replace(first match) / replaceAll(all matches) | Params: 2 Required | Returns: string | O(n)
console.log("a-b-c".replace("-", "+"), "a-b-c".replaceAll("-", "+"));

// repeat(count) / padStart(len, fill) / padEnd(len, fill)
console.log("ab".repeat(3), "7".padStart(3, "0"), "Hi".padEnd(5, "."));

// Reverse a string - convert to array, reverse, join
const reversed = s.split("").reverse().join("");
console.log(reversed);

// Palindrome check
const word = "madam";
console.log(word === [...word].reverse().join("") ? "Palindrome" : "Not palindrome");

// Count vowels with a regular expression
console.log((s.match(/[aeiou]/gi) || []).length);

// Character frequency
const freq = {};
for (const ch of "banana") freq[ch] = (freq[ch] || 0) + 1;
console.log(freq);

// Comparison - === compares values; localeCompare for sorting
console.log("apple" === "apple", "apple" < "banana", "a".localeCompare("b"));

// Strings are immutable - assigning to an index silently does nothing
const fixed = "cat";
// fixed[0] = "b"; would be ignored (TypeError in strict mode)
console.log("b" + fixed.slice(1));

// Building strings in a loop - array + join (Java would use StringBuilder)
const parts = [];
for (let i = 1; i <= 5; i++) parts.push(i);
console.log(parts.join(","));

// Multi-line template literal
console.log(`Line one
Line two`);
