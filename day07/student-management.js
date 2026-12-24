let students = [
    { id: 1, name: "Arun", marks: 85 },
    { id: 2, name: "Priya", marks: 92 },
    { id: 3, name: "Kumar", marks: 45 },
    { id: 4, name: "Divya", marks: 76 }
];

// Display all students
function displayStudents() {
    console.log("\n--- Student List ---");

    students.forEach(student => {
        console.log(
            `ID: ${student.id} | Name: ${student.name} | Marks: ${student.marks}`
        );
    });
}

// Add a student
function addStudent(id, name, marks) {
    students.push({ id, name, marks });
    console.log("Student added successfully!");
}

// Search student by ID
function searchStudent(id) {
    const student = students.find(student => student.id === id);

    if (student) {
        console.log("Student Found:", student);
    } else {
        console.log("Student not found!");
    }
}

// Display passed students
function displayPassedStudents() {
    const passed = students.filter(student => student.marks >= 50);

    console.log("\n--- Passed Students ---");
    console.log(passed);
}

// Calculate average marks
function calculateAverage() {
    const total = students.reduce((sum, student) => {
        return sum + student.marks;
    }, 0);

    const average = total / students.length;

    console.log("Class Average:", average.toFixed(2));
}

// Execute project
displayStudents();

addStudent(5, "Rahul", 88);

displayStudents();

searchStudent(3);

displayPassedStudents();

calculateAverage();