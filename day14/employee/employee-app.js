// Main Employee Application

import {
    addEmployee,
    displayEmployees,
    calculateTotalSalary
} from "./employee-service.js";

console.log("EMPLOYEE MANAGEMENT SYSTEM");

addEmployee(101, "Vishruth", "Developer", 30000);
addEmployee(102, "Arun", "Designer", 25000);
addEmployee(103, "Rahul", "Tester", 28000);

displayEmployees();

console.log(
    "\nTotal Salary: ₹" + calculateTotalSalary()
);