// Export Student Class

export default class Student {
    constructor(id, name, department, marks) {
        this.id = id;
        this.name = name;
        this.department = department;
        this.marks = marks;
    }

    displayDetails() {
        console.log("Student Details");
        console.log("ID:", this.id);
        console.log("Name:", this.name);
        console.log("Department:", this.department);
        console.log("Marks:", this.marks);
    }

    isPassed() {
        return this.marks >= 50;
    }
}