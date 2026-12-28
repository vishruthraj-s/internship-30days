// GET Request using Fetch API

async function getUsers() {
    try {
        const response = await fetch(
            "https://jsonplaceholder.typicode.com/users"
        );

        if (!response.ok) {
            throw new Error("Failed to fetch users");
        }

        const users = await response.json();

        console.log("User Details:\n");

        users.forEach((user) => {
            console.log("ID:", user.id);
            console.log("Name:", user.name);
            console.log("Email:", user.email);
            console.log("-------------------");
        });

        console.log("Total Users:", users.length);

    } catch (error) {
        console.log("Error:", error.message);
    }
}

getUsers();