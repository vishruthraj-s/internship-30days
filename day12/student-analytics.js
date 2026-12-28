// Student Performance Analytics

const students = [
    { id: 1, name: "Vishruth", marks: 95 },
    { id: 2, name: "Arun", marks: 45 },
    { id: 3, name: "Rahul", marks: 85 },
    { id: 4, name: "Karthik", marks: 65 },
    { id: 5, name: "Ajay", marks: 75 }
];

// 1. Display all students
console.log("===== ALL STUDENTS =====");

students.forEach((student) => {
    console.log(`${student.name}: ${student.marks}`);
});


// 2. Filter passed students
const passedStudents = students.filter(
    student => student.marks >= 50
);

console.log("\n===== PASSED STUDENTS =====");

passedStudents.forEach((student) => {
    console.log(student.name);
});


// 3. Find topper
const topper = students.reduce((best, student) => {
    return student.marks > best.marks ? student : best;
});

console.log("\n===== TOPPER =====");
console.log(topper.name, topper.marks);


// 4. Calculate average
const totalMarks = students.reduce(
    (sum, student) => sum + student.marks,
    0
);

const average = totalMarks / students.length;

console.log("\nAverage Marks:", average);


// 5. Sort students by marks
const sortedStudents = [...students].sort(
    (a, b) => b.marks - a.marks
);

console.log("\n===== RANKING =====");

sortedStudents.forEach((student, index) => {
    console.log(`${index + 1}. ${student.name} - ${student.marks}`);
});


// 6. Find student
const searchedStudent = students.find(
    student => student.name === "Vishruth"
);

console.log("\n===== SEARCH RESULT =====");
console.log(searchedStudent);


// 7. Check whether all students passed
const allPassed = students.every(
    student => student.marks >= 50
);

console.log("\nAll Students Passed:", allPassed);


// 8. Check whether any student scored above 90
const hasTopper = students.some(
    student => student.marks > 90
);

console.log("Has Student Above 90:", hasTopper);