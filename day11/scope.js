// 1. Global Scope

const college = "Panimalar Engineering College";

function displayCollege() {
    console.log("College:", college);
}

displayCollege();


// 2. Function Scope

function studentDetails() {
    const student = "Vishruth";
    console.log("Student:", student);
}

studentDetails();


// 3. Block Scope

if (true) {
    let department = "CSE";
    const year = "First Year";

    console.log("Department:", department);
    console.log("Year:", year);
}