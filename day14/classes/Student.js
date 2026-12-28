// Student Class

export default class Student {
    constructor(name, marks) {
        this.name = name;
        this.marks = marks;
    }

    display() {
        console.log("Student:", this.name);
        console.log("Marks:", this.marks);
    }
}