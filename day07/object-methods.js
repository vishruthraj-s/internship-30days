const student = {
    name: "Vishruth",
    department: "CSE",
    marks: 95,

    displayDetails() {
        console.log("Student Name:", this.name);
        console.log("Department:", this.department);
        console.log("Marks:", this.marks);
    },

    checkResult() {
        if (this.marks >= 50) {
            console.log("Result: Pass");
        } else {
            console.log("Result: Fail");
        }
    }
};

student.displayDetails();
student.checkResult();