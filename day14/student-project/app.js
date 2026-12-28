// Main Student Management Application

import {
    addStudent,
    displayStudents,
    findStudent,
    calculateAverage,
    getTopper
} from "./services/student-service.js";

console.log("STUDENT MANAGEMENT SYSTEM");

addStudent(101, "Vishruth", "CSE", 95);
addStudent(102, "Arun", "CSE", 85);
addStudent(103, "Rahul", "IT", 78);
addStudent(104, "Kumar", "ECE", 90);

// Display all students
displayStudents();

// Search student
console.log("\nSearch Student:");

const student = findStudent(101);

if (student) {
    student.display();
} else {
    console.log("Student not found.");
}

// Calculate average
console.log(
    "\nAverage Marks:",
    calculateAverage().toFixed(2)
);

// Find topper
console.log("\nClass Topper:");

const topper = getTopper();

if (topper) {
    topper.display();
}