// JavaScript reduce() Method

const marks = [75, 85, 90, 65, 95];

// Calculate total marks
const total = marks.reduce((sum, mark) => {
    return sum + mark;
}, 0);

console.log("Total Marks:", total);


// Calculate average marks
const average = total / marks.length;

console.log("Average Marks:", average);


// Calculate total salary
const salaries = [30000, 25000, 40000, 35000];

const totalSalary = salaries.reduce((sum, salary) => {
    return sum + salary;
}, 0);

console.log("Total Salary:", totalSalary);