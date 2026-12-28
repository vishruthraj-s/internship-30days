// JavaScript Inheritance

// Parent Class
class Person {

    constructor(name, age) {
        this.name = name;
        this.age = age;
    }

    displayPerson() {
        console.log("Name:", this.name);
        console.log("Age:", this.age);
    }
}

// Child Class
class Student extends Person {

    constructor(name, age, department, college) {
        super(name, age);

        this.department = department;
        this.college = college;
    }

    displayStudent() {
        console.log("\nStudent Details");

        this.displayPerson();

        console.log("Department:", this.department);
        console.log("College:", this.college);
    }
}

// Create Object
const student1 = new Student(
    "Vishruth",
    18,
    "CSE",
    "Panimalar Engineering College"
);

student1.displayStudent();