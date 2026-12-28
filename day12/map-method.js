// JavaScript map() Method

const marks = [75, 85, 90, 65, 95];

// Add 5 marks to every student
const updatedMarks = marks.map((mark) => {
    return mark + 5;
});

console.log("Original Marks:", marks);

console.log("Updated Marks:", updatedMarks);


// Convert names to uppercase

const students = [
    "Vishruth",
    "Arun",
    "Rahul",
    "Karthik"
];

const uppercaseNames = students.map((name) => {
    return name.toUpperCase();
});

console.log("\nStudent Names:", students);
console.log("Uppercase Names:", uppercaseNames);