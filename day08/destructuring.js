// Array destructuring
const skills = ["HTML", "CSS", "JavaScript", "React"];

const [firstSkill, secondSkill, thirdSkill, fourthSkill] = skills;

console.log("My Skills:");
console.log(firstSkill);
console.log(secondSkill);
console.log(thirdSkill);
console.log(fourthSkill);

// Object destructuring
const student = {
    name: "Vishruth",
    department: "CSE",
    college: "Panimalar Engineering College",
    cgpa: 9.65
};

const {
    name,
    department,
    college,
    cgpa
} = student;

console.log("\nStudent Details:");
console.log("Name:", name);
console.log("Department:", department);
console.log("College:", college);
console.log("CGPA:", cgpa);