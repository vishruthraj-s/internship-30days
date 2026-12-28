// Greeting
const greet = (name = "Student") => {
    console.log(`Welcome, ${name}!`);
};

greet("Vishruth");
greet();

// Student details
function displayStudent(name = "Unknown", department = "CSE", year = 1) {
    console.log(`
Name: ${name}
Department: ${department}
Year: ${year}
`);
}

displayStudent("Vishruth", "CSE", 1);
displayStudent();

// Calculate price
function calculatePrice(price, tax = 18) {
    return price + (price * tax / 100);
}

console.log("Price with default tax:", calculatePrice(1000));
console.log("Price with custom tax:", calculatePrice(1000, 5));