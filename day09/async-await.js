function getStudent() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve({
                id: 1,
                name: "Vishruth",
                department: "CSE",
                marks: 95
            });
        }, 2000);
    });
}

async function displayStudent() {
    try {
        console.log("Loading student details...");

        const student = await getStudent();

        console.log("\nStudent Details:");
        console.log("ID:", student.id);
        console.log("Name:", student.name);
        console.log("Department:", student.department);
        console.log("Marks:", student.marks);

    } catch (error) {
        console.log("Error:", error);
    }
}

displayStudent();