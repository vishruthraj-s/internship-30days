// JSON Basics

const student = {
    id: 101,
    name: "Vishruth",
    department: "CSE",
    college: "Panimalar Engineering College",
    isStudent: true,
    skills: ["HTML", "CSS", "JavaScript", "React"]
};

// Display JavaScript object
console.log("Student Object:");
console.log(student);

// Display individual properties
console.log("\nStudent Name:", student.name);
console.log("Department:", student.department);

// JSON data
const studentJSON = `{
    "id": 101,
    "name": "Vishruth",
    "department": "CSE",
    "isStudent": true
}`;

console.log("\nJSON Data:");
console.log(studentJSON);