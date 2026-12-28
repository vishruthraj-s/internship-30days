// JSON.stringify()

const student = {
    id: 101,
    name: "Vishruth",
    department: "CSE",
    skills: ["HTML", "CSS", "JavaScript", "React"]
};

// Convert JavaScript object into JSON string
const jsonData = JSON.stringify(student);

console.log("JavaScript Object:");
console.log(student);

console.log("\nJSON String:");
console.log(jsonData);

// Pretty-print JSON
const formattedJSON = JSON.stringify(student, null, 4);

console.log("\nFormatted JSON:");
console.log(formattedJSON);

// Check data type
console.log("\nOriginal Type:", typeof student);
console.log("Converted Type:", typeof jsonData);