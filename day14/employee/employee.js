// Employee Model

export default class Employee {
    constructor(id, name, role, salary) {
        this.id = id;
        this.name = name;
        this.role = role;
        this.salary = salary;
    }

    display() {
        console.log(
            `ID: ${this.id} | Name: ${this.name} | Role: ${this.role} | Salary: ₹${this.salary}`
        );
    }
}