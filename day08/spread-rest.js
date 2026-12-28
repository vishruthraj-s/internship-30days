// Spread with arrays
const frontend = ["HTML", "CSS", "JavaScript"];
const backend = ["Node.js", "Express"];

const fullstack = [...frontend, ...backend];

console.log("Full Stack Skills:", fullstack);

// Spread with objects
const student = {
    name: "Vishruth",
    department: "CSE"
};

const updatedStudent = {
    ...student,
    semester: 2,
    college: "Panimalar Engineering College"
};

console.log("Student Details:", updatedStudent);

// Rest operator
function calculateTotal(...marks) {
    return marks.reduce((total, mark) => total + mark, 0);
}

console.log("Total Marks:", calculateTotal(85, 90, 95));