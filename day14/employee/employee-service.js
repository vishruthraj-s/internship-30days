// Employee Service

import Employee from "./employee.js";

const employees = [];

export function addEmployee(id, name, role, salary) {
    const employee = new Employee(id, name, role, salary);

    employees.push(employee);

    console.log("Employee added:", name);
}

export function displayEmployees() {
    console.log("\nEmployee List:");

    employees.forEach(employee => employee.display());
}

export function calculateTotalSalary() {
    return employees.reduce(
        (total, employee) => total + employee.salary,
        0
    );
}