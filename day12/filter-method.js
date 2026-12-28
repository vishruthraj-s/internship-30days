// JavaScript filter() Method

const marks = [45, 85, 32, 90, 65, 25, 75];

// Filter passing students
const passed = marks.filter((mark) => {
    return mark >= 50;
});

console.log("All Marks:", marks);
console.log("Passed Marks:", passed);


// Filter students with high marks

const highMarks = marks.filter((mark) => {
    return mark >= 75;
});

console.log("High Marks:", highMarks);


// Filter even numbers

const numbers = [10, 15, 20, 25, 30, 35];

const evenNumbers = numbers.filter((num) => {
    return num % 2 === 0;
});

console.log("Even Numbers:", evenNumbers);