/* =====================================================================
   Student Information Management - JavaScript Fundamentals
   Every concept is shown with console.log(). The output is also mirrored
   on index.html so you can see it without opening the console.
   ===================================================================== */

// ---- Helper: mirror console.log into the HTML page (browser only) ----
const originalLog = console.log;
let currentBox = null;

function section(title) {
  originalLog(`\n===== ${title} =====`);
  if (typeof document !== "undefined") {
    const sec = document.createElement("section");
    sec.innerHTML = `<h2>${title}</h2><pre></pre>`;
    document.getElementById("output").appendChild(sec);
    currentBox = sec.querySelector("pre");
  }
}

console.log = function (...args) {
  originalLog(...args);
  if (currentBox) {
    const text = args.map(a => (typeof a === "object" && a !== null ? JSON.stringify(a) : String(a))).join(" ");
    currentBox.textContent += text + "\n";
  }
};

/* =====================================================================
   1. JAVASCRIPT INTRODUCTION & TOKENS
   Tokens are the smallest units of a program.
   ===================================================================== */
section("1. Tokens");

// Comment: single-line (//) and multi-line (/* ... */) comments are ignored by JS.

// Keywords: reserved words with special meaning (let, const, if, function ...)
// Identifiers: names we give to variables/functions (studentName, calculateGrade)
// Literals: fixed values (101, "Anita", true, 85.5)
// Operators: + - * / % = === > &&
// Separators: ( ) { } [ ] ; , .
let studentName = "Anita";      // identifier: studentName | literal: "Anita"
const studentId = 101;          // keyword: const | literal: 101
let marks = 85 + 10;            // operator: +

function calculateGrade(score) { // keyword: function | identifier: calculateGrade
  if (score >= 90) {             // keyword: if | operator: >=
    return "A";
  }
  return "B";
}

console.log("Identifier (studentName):", studentName);
console.log("Literal (studentId):", studentId);
console.log("Operator (85 + 10):", marks);
console.log("Keyword 'function' used -> Grade:", calculateGrade(marks));
console.log("Separators used: ( ) { } ; ,");

/* =====================================================================
   2. VARIABLES: var, let, const
   ===================================================================== */
section("2. Variables (var, let, const)");

// var: function-scoped, can be redeclared and reassigned
var course = "Computer Science";
var course = "Information Technology"; // redeclaration allowed with var
course = "Electronics";                // reassignment allowed
console.log("var after redeclare + reassign:", course);

// let: block-scoped, can be reassigned but NOT redeclared in the same scope
let semester = 1;
semester = 2; // reassignment allowed
// let semester = 3; // SyntaxError: Identifier 'semester' has already been declared
console.log("let after reassignment:", semester);

// const: block-scoped, cannot be reassigned or redeclared
const college = "ABC Engineering College";
// college = "XYZ"; // TypeError: Assignment to constant variable
console.log("const value:", college);

try {
  eval('const x = 1; x = 2;'); // demonstrate the const error safely
} catch (e) {
  console.log("Reassigning const ->", e.name + ":", e.message);
}

// Scope difference: var leaks out of a block, let/const do not
if (true) {
  var varInBlock = "I am var";
  let letInBlock = "I am let";
  const constInBlock = "I am const";
}
console.log("var outside block:", varInBlock);
console.log("let outside block:", typeof letInBlock);     // "undefined"
console.log("const outside block:", typeof constInBlock); // "undefined"

// const with objects: the reference is fixed but contents can change
const student = { name: "Ravi", age: 20 };
student.age = 21;
console.log("const object (age changed):", student);

/* =====================================================================
   3. HOISTING (separate examples)
   Declarations are moved to the top of their scope before execution.
   ===================================================================== */
section("3. Hoisting");

// Example 1: var is hoisted and initialised with undefined
console.log("var before declaration:", hoistedVarStudent); // undefined (no error)
var hoistedVarStudent = "Priya";
console.log("var after declaration:", hoistedVarStudent);

// Example 2: let is hoisted but stays in the Temporal Dead Zone (TDZ)
try {
  console.log(hoistedLetStudent);
} catch (e) {
  console.log("let before declaration ->", e.name + ":", e.message);
}
let hoistedLetStudent = "Kiran";
console.log("let after declaration:", hoistedLetStudent);

// Example 3: const behaves like let (Temporal Dead Zone)
try {
  console.log(hoistedConstStudent);
} catch (e) {
  console.log("const before declaration ->", e.name + ":", e.message);
}
const hoistedConstStudent = "Meena";
console.log("const after declaration:", hoistedConstStudent);

// Example 4: function declarations are fully hoisted
console.log("Function hoisting:", welcomeStudent("Sneha"));
function welcomeStudent(name) {
  return "Welcome, " + name + "!";
}

/* =====================================================================
   4. DATA TYPES (checked with typeof)
   ===================================================================== */
section("4. Data Types");

const rollNumber = 25;                       // Number
const fullName = "Anita Sharma";             // String
const isPassed = true;                       // Boolean
let address;                                 // Undefined (declared, no value)
const scholarship = null;                    // Null (intentionally empty)
const bigStudentCount = 9007199254740993n;   // BigInt (note the n suffix)
const uniqueId = Symbol("studentId");        // Symbol (always unique)
const studentProfile = { name: "Anita", age: 20, course: "CSE" }; // Object

console.log("Number    :", rollNumber, "->", typeof rollNumber);
console.log("String    :", fullName, "->", typeof fullName);
console.log("Boolean   :", isPassed, "->", typeof isPassed);
console.log("Undefined :", address, "->", typeof address);
console.log("Null      :", scholarship, "->", typeof scholarship, "(historic quirk: null is reported as 'object')");
console.log("BigInt    :", String(bigStudentCount), "->", typeof bigStudentCount);
console.log("Symbol    :", uniqueId.toString(), "->", typeof uniqueId);
console.log("Object    :", studentProfile, "->", typeof studentProfile);

/* =====================================================================
   5. ARRAYS - built-in functions (with before & after output)
   ===================================================================== */
section("5. Arrays");

const students = ["Anita", "Ravi", "Priya", "Kiran", "Meena", "Sneha", "Arjun", "Divya", "Rahul", "Lakshmi"];
console.log("Original array (10 students):", students);

// Fresh copy helper so each example starts from the same data
const fresh = () => [...students];

// push(): add to the END, returns new length
let a = fresh();
console.log("\n[push] before:", a.length, "students");
a.push("Vikram");
console.log("[push] after :", a);

// pop(): remove from the END, returns removed item
a = fresh();
console.log("\n[pop] before:", a);
console.log("[pop] removed:", a.pop());
console.log("[pop] after :", a);

// shift(): remove from the START
a = fresh();
console.log("\n[shift] before:", a);
console.log("[shift] removed:", a.shift());
console.log("[shift] after :", a);

// unshift(): add to the START
a = fresh();
console.log("\n[unshift] before:", a);
a.unshift("Zara");
console.log("[unshift] after :", a);

// slice(start, end): returns a copy of a part, original unchanged
a = fresh();
console.log("\n[slice] original:", a);
console.log("[slice(2,5)] result:", a.slice(2, 5));
console.log("[slice] original after (unchanged):", a);

// splice(start, deleteCount, ...items): changes the original array
a = fresh();
console.log("\n[splice] before:", a);
const removed = a.splice(2, 2, "Nikhil", "Pooja"); // remove 2 at index 2, insert 2
console.log("[splice] removed:", removed);
console.log("[splice] after :", a);

// indexOf(): position of an item (-1 if not found)
console.log("\n[indexOf] 'Meena' is at index:", students.indexOf("Meena"));
console.log("[indexOf] 'Zoya' is at index :", students.indexOf("Zoya"));

// includes(): true/false
console.log("\n[includes] has 'Ravi'?", students.includes("Ravi"));
console.log("[includes] has 'Zoya'?", students.includes("Zoya"));

// join(): array -> string
console.log("\n[join] ", students.join(", "));

// concat(): merge arrays into a new one
const newBatch = ["Harsha", "Tanvi"];
console.log("\n[concat] result:", students.concat(newBatch));

// reverse(): reverses the original array in place
a = fresh();
console.log("\n[reverse] before:", a);
a.reverse();
console.log("[reverse] after :", a);

// sort(): alphabetical order, in place
a = fresh();
console.log("\n[sort] before:", a);
a.sort();
console.log("[sort] after :", a);

// forEach(): run a function for each item (returns nothing)
console.log("\n[forEach] roll call:");
students.forEach((name, index) => {
  console.log(`  Roll No ${index + 1}: ${name}`);
});

// map(): build a NEW array by transforming every item
const upperNames = students.map(name => name.toUpperCase());
console.log("\n[map] before:", students);
console.log("[map] after :", upperNames);

// filter(): keep items that pass a test
const longNames = students.filter(name => name.length > 5);
console.log("\n[filter] names longer than 5 letters:", longNames);

// find(): first item that passes a test (undefined if none)
const firstWithA = students.find(name => name.startsWith("A"));
console.log("\n[find] first name starting with 'A':", firstWithA);
console.log("[find] first name starting with 'Z':", students.find(name => name.startsWith("Z")));

// Real-time example: student marks using objects + array methods
const report = [
  { name: "Anita", marks: 92 },
  { name: "Ravi", marks: 67 },
  { name: "Priya", marks: 78 },
  { name: "Kiran", marks: 45 }
];
console.log("\n[Student report] passed students:", report.filter(s => s.marks >= 50).map(s => s.name));
console.log("[Student report] topper:", report.find(s => s.marks > 90));

section("Done");
console.log("All JavaScript fundamentals demonstrated successfully!");
