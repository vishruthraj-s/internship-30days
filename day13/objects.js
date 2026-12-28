// Advanced JavaScript Objects

const student = {
    id: 101,
    name: "Vishruth",
    department: "CSE",
    college: "Panimalar Engineering College",

    marks: {
        programming: 95,
        mathematics: 90,
        physics: 85
    },

    skills: ["HTML", "CSS", "JavaScript", "React"],

    displayDetails() {
        console.log("Student Details");
        console.log("ID:", this.id);
        console.log("Name:", this.name);
        console.log("Department:", this.department);
        console.log("College:", this.college);

        console.log("\nMarks:", this.marks);
        console.log("Skills:", this.skills);
    }
};

student.displayDetails();

// Access nested properties

console.log("\nProgramming Marks:", student.marks.programming);

// Access array inside object

console.log("First Skill:", student.skills[0]);

// Add new property

student.year = "First Year";

console.log("Year:", student.year);