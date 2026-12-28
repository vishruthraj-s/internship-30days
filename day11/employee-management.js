// Employee Management System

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
class Employee extends Person {
    constructor(name, age, role, salary) {
        super(name, age);

        this.role = role;
        this.salary = salary;
    }

    displayDetails() {
        console.log("\nEmployee Details");

        this.displayPerson();

        console.log("Role:", this.role);
        console.log("Salary:", this.salary);
    }

    updateSalary(newSalary) {
        try {
            if (newSalary <= 0) {
                throw new Error("Salary must be greater than zero");
            }

            this.salary = newSalary;

            console.log("Salary updated successfully!");

        } catch (error) {
            console.log("Error:", error.message);
        }
    }
}

// Employee Management
class EmployeeManagement {

    constructor() {
        this.employees = [];
    }

    addEmployee(employee) {
        this.employees.push(employee);
        console.log("Employee added:", employee.name);
    }

    displayEmployees() {
        console.log("\n===== EMPLOYEE LIST =====");

        this.employees.forEach((employee) => {
            employee.displayDetails();
        });
    }

    searchEmployee(name) {
        const employee = this.employees.find(
            (emp) => emp.name.toLowerCase() === name.toLowerCase()
        );

        if (employee) {
            employee.displayDetails();
        } else {
            console.log("Employee not found!");
        }
    }

    calculateTotalSalary() {
        const total = this.employees.reduce(
            (sum, employee) => sum + employee.salary,
            0
        );

        console.log("\nTotal Salary:", total);
    }
}

// Create Management System
const management = new EmployeeManagement();

// Create Employees
const employee1 = new Employee("Vishruth", 18, "Developer", 30000);
const employee2 = new Employee("Arun", 20, "Designer", 25000);
const employee3 = new Employee("Rahul", 22, "Tester", 28000);

// Add Employees
management.addEmployee(employee1);
management.addEmployee(employee2);
management.addEmployee(employee3);

// Display Employees
management.displayEmployees();

// Search Employee
console.log("\n===== SEARCH EMPLOYEE =====");
management.searchEmployee("Vishruth");

// Update Salary
console.log("\n===== UPDATE SALARY =====");
employee1.updateSalary(35000);

// Test invalid salary
employee2.updateSalary(-500);

// Calculate Total Salary
management.calculateTotalSalary();