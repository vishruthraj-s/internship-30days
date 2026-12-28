// JSON.parse()

const jsonData = `{
    "id": 101,
    "name": "Vishruth",
    "department": "CSE",
    "college": "Panimalar Engineering College",
    "skills": ["HTML", "CSS", "JavaScript", "React"]
}`;

// Convert JSON string into JavaScript object
const student = JSON.parse(jsonData);

console.log("JavaScript Object:");
console.log(student);

// Access object properties
console.log("\nStudent Name:", student.name);
console.log("Department:", student.department);
console.log("First Skill:", student.skills[0]);

// Check data type
console.log("\nJSON Type:", typeof jsonData);
console.log("Object Type:", typeof student);