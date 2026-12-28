// Student Service

import Student from "../models/Student.js";

const students = [];

export function addStudent(id, name, department, marks) {
    if (students.some(student => student.id === id)) {
        console.log("Student ID already exists!");
        return;
    }

    const student = new Student(id, name, department, marks);

    students.push(student);

    console.log("Student added:", name);
}

export function displayStudents() {
    console.log("\nStudent Records:");

    if (students.length === 0) {
        console.log("No students found.");
        return;
    }

    students.forEach(student => student.display());
}

export function findStudent(id) {
    return students.find(student => student.id === id);
}

export function calculateAverage() {
    if (students.length === 0) {
        return 0;
    }

    const total = students.reduce(
        (sum, student) => sum + student.marks,
        0
    );

    return total / students.length;
}

export function getTopper() {
    return students.reduce((topper, student) =>
        student.marks > topper.marks ? student : topper
    , students[0]);
}