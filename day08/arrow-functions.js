// Greeting function
const greet = name => `Hello, ${name}!`;

console.log(greet("Vishruth"));

// Addition
const add = (a, b) => a + b;

console.log("Addition:", add(10, 20));

// Multiplication
const multiply = (a, b) => a * b;

console.log("Multiplication:", multiply(5, 4));

// Square
const square = number => number * number;

console.log("Square:", square(6));

// Pass or Fail
const checkResult = marks =>
    marks >= 50 ? "PASS" : "FAIL";

console.log("Result:", checkResult(95));