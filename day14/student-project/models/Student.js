// Student Model

export default class Student {
    constructor(id, name, department, marks) {
        this.id = id;
        this.name = name;
        this.department = department;
        this.marks = marks;
    }

    display() {
        console.log(
            `ID: ${this.id} | Name: ${this.name} | Department: ${this.department} | Marks: ${this.marks}`
        );
    }
}