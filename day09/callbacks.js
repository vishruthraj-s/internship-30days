function studentDetails(name, department, callback) {
    console.log("Student Name:", name);
    console.log("Department:", department);

    callback();
}

function displayMessage() {
    console.log("Student information displayed successfully!");
}

studentDetails("Vishruth", "CSE", displayMessage);


// Calculator using callbacks

function calculator(a, b, operation) {
    return operation(a, b);
}

const add = (x, y) => x + y;
const multiply = (x, y) => x * y;
const subtract = (x, y) => x - y;

console.log("Addition:", calculator(10, 5, add));
console.log("Multiplication:", calculator(10, 5, multiply));
console.log("Subtraction:", calculator(10, 5, subtract));