// JavaScript Method Chaining

const students = [
    { name: "Vishruth", marks: 95 },
    { name: "Arun", marks: 45 },
    { name: "Rahul", marks: 85 },
    { name: "Karthik", marks: 35 },
    { name: "Ajay", marks: 75 }
];

// Get passed students
const passedStudents = students
    .filter(student => student.marks >= 50);

console.log("Passed Students:", passedStudents);


// Get names of passed students
const passedNames = students
    .filter(student => student.marks >= 50)
    .map(student => student.name);

console.log("\nPassed Student Names:", passedNames);


// Calculate total marks of passed students
const totalMarks = students
    .filter(student => student.marks >= 50)
    .map(student => student.marks)
    .reduce((sum, mark) => sum + mark, 0);

console.log("\nTotal Passed Marks:", totalMarks);


// Calculate average marks of passed students
const averageMarks = totalMarks / passedStudents.length;

console.log("Average Marks:", averageMarks);