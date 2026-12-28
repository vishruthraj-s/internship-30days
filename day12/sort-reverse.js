// JavaScript sort() and reverse()

const marks = [75, 95, 60, 85, 70];

console.log("Original Marks:", marks);

// Ascending order
const ascending = [...marks].sort((a, b) => a - b);

console.log("Ascending:", ascending);

// Descending order
const descending = [...marks].sort((a, b) => b - a);

console.log("Descending:", descending);

// Reverse array
const reversed = [...marks].reverse();

console.log("Reversed:", reversed);


// Sort student names
const students = [
    "Vishruth",
    "Arun",
    "Rahul",
    "Karthik"
];

const sortedNames = [...students].sort();

console.log("Sorted Names:", sortedNames);