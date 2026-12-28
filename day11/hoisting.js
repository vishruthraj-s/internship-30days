// 1. Var Hoisting

console.log("Var Hoisting:");

console.log(age);

var age = 18;


// 2. Function Hoisting

console.log("\nFunction Hoisting:");

displayMessage();

function displayMessage() {
    console.log("Welcome to JavaScript!");
}


// 3. Let and Const

console.log("\nLet and Const:");

let department = "CSE";
const college = "Panimalar Engineering College";

console.log("Department:", department);
console.log("College:", college);