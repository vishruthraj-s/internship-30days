// Student API Management System

const API_URL = "https://jsonplaceholder.typicode.com/users";

// GET: Fetch students
async function getStudents() {
    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Failed to fetch students");
        }

        const students = await response.json();

        console.log("\n--- STUDENT LIST ---");

        students.forEach((student) => {
            console.log(
                student.id,
                student.name,
                student.email
            );
        });

    } catch (error) {
        console.log("GET Error:", error.message);
    }
}

// POST: Create student
async function addStudent() {
    try {
        const response = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                name: "Vishruth",
                email: "vishruth@example.com"
            })
        });

        if (!response.ok) {
            throw new Error("Failed to add student");
        }

        const student = await response.json();

        console.log("\nStudent Added:", student);

    } catch (error) {
        console.log("POST Error:", error.message);
    }
}

// PUT: Replace student
async function updateStudent() {
    try {
        const response = await fetch(`${API_URL}/1`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                id: 1,
                name: "Updated Student",
                email: "updated@example.com"
            })
        });

        if (!response.ok) {
            throw new Error("Failed to update student");
        }

        const student = await response.json();

        console.log("\nStudent Updated:", student);

    } catch (error) {
        console.log("PUT Error:", error.message);
    }
}

// PATCH: Update student email
async function patchStudent() {
    try {
        const response = await fetch(`${API_URL}/1`, {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                email: "newemail@example.com"
            })
        });

        if (!response.ok) {
            throw new Error("Failed to patch student");
        }

        const student = await response.json();

        console.log("\nStudent Partially Updated:", student);

    } catch (error) {
        console.log("PATCH Error:", error.message);
    }
}

// DELETE: Remove student
async function deleteStudent() {
    try {
        const response = await fetch(`${API_URL}/1`, {
            method: "DELETE"
        });

        if (!response.ok) {
            throw new Error("Failed to delete student");
        }

        console.log("\nStudent Deleted Successfully!");
        console.log("Status:", response.status);

    } catch (error) {
        console.log("DELETE Error:", error.message);
    }
}

// Run all operations
async function main() {
    await getStudents();
    await addStudent();
    await updateStudent();
    await patchStudent();
    await deleteStudent();
}

main();