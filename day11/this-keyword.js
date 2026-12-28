// The this Keyword

const student = {
    name: "Vishruth",
    college: "Panimalar Engineering College",
    department: "CSE",
    year: "First Year",

    displayDetails: function () {
        console.log("Student Details");

        console.log("Name:", this.name);
        console.log("College:", this.college);
        console.log("Department:", this.department);
        console.log("Year:", this.year);
    }
};

student.displayDetails();


// Another Example

const employee = {
    name: "Arun",
    salary: 30000,

    displaySalary: function () {
        console.log(this.name, "earns", this.salary);
    }
};

employee.displaySalary();