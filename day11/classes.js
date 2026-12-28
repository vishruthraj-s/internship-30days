// JavaScript Classes

class Student {

    constructor(name, department, college) {
        this.name = name;
        this.department = department;
        this.college = college;
    }

    displayDetails() {
        console.log("\nStudent Details");
        console.log("Name:", this.name);
        console.log("Department:", this.department);
        console.log("College:", this.college);
    }
}

// Create student objects

const student1 = new Student(
    "Vishruth",
    "CSE",
    "Panimalar Engineering College"
);

const student2 = new Student(
    "Arun",
    "IT",
    "Panimalar Engineering College"
);

// Display details

student1.displayDetails();
student2.displayDetails();