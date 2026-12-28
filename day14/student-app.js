// Import Student Class

import Student from "./Student.js";

const student1 = new Student(
    101,
    "Vishruth",
    "CSE",
    95
);

const student2 = new Student(
    102,
    "Arun",
    "CSE",
    42
);

student1.displayDetails();

console.log("Passed:", student1.isPassed());

console.log("\n------------------\n");

student2.displayDetails();

console.log("Passed:", student2.isPassed());