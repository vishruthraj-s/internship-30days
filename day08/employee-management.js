// Employee data
let employees = [
    {
        id: 1,
        name: "Arun",
        department: "Development",
        salary: 30000
    },
    {
        id: 2,
        name: "Priya",
        department: "Testing",
        salary: 35000
    },
    {
        id: 3,
        name: "Kumar",
        department: "Design",
        salary: 28000
    }
];

// Display employees
const displayEmployees = () => {
    console.log("\n===== EMPLOYEE LIST =====");

    employees.forEach(({ id, name, department, salary }) => {
        console.log(`
ID: ${id}
Name: ${name}
Department: ${department}
Salary: ₹${salary}
`);
    });
};

// Add employee with default department
const addEmployee = (
    id,
    name,
    department = "General",
    salary = 20000
) => {
    const newEmployee = {
        id,
        name,
        department,
        salary
    };

    employees = [...employees, newEmployee];

    console.log(`${name} added successfully!`);
};

// Search employee
const searchEmployee = (id) => {
    const employee = employees.find(emp => emp.id === id);

    if (employee) {
        console.log("Employee Found:", employee);
    } else {
        console.log("Employee Not Found!");
    }
};

// Filter employees by salary
const filterEmployees = (minimumSalary = 30000) => {
    const result = employees.filter(
        emp => emp.salary >= minimumSalary
    );

    console.log("\nEmployees Above Minimum Salary:");
    console.log(result);
};

// Calculate total salary using rest
const calculateTotalSalary = (...salaries) => {
    return salaries.reduce((total, salary) => total + salary, 0);
};

// Update employee using spread
const updateEmployee = (id, newSalary) => {
    employees = employees.map(emp =>
        emp.id === id
            ? { ...emp, salary: newSalary }
            : emp
    );
};

// Execute project
displayEmployees();

addEmployee(4, "Divya", "HR", 32000);

updateEmployee(1, 40000);

searchEmployee(1);

filterEmployees();

const salaries = employees.map(emp => emp.salary);

console.log(
    "\nTotal Salary:",
    calculateTotalSalary(...salaries)
);

displayEmployees();