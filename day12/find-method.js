// JavaScript find() and findIndex()

const students = [
    { id: 1, name: "Vishruth", marks: 95 },
    { id: 2, name: "Arun", marks: 75 },
    { id: 3, name: "Rahul", marks: 85 },
    { id: 4, name: "Karthik", marks: 60 }
];

// Find student by name
const student = students.find((student) => {
    return student.name === "Rahul";
});

console.log("Found Student:", student);


// Find student index
const index = students.findIndex((student) => {
    return student.name === "Rahul";
});

console.log("Student Index:", index);


// Find first student scoring above 90
const topper = students.find((student) => {
    return student.marks > 90;
});

console.log("Topper:", topper);


// Search unavailable student
const unavailable = students.find((student) => {
    return student.name === "Ajay";
});

console.log("Unavailable Student:", unavailable);