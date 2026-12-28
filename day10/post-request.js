// POST Request using Fetch API

async function createUser() {
    try {
        const response = await fetch(
            "https://jsonplaceholder.typicode.com/users",
            {
                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    name: "Vishruth",
                    username: "vishruth123",
                    email: "vishruth@example.com"
                })
            }
        );

        if (!response.ok) {
            throw new Error("Failed to create user");
        }

        const user = await response.json();

        console.log("User Created Successfully!");
        console.log("ID:", user.id);
        console.log("Name:", user.name);
        console.log("Username:", user.username);
        console.log("Email:", user.email);

    } catch (error) {
        console.log("Error:", error.message);
    }
}

createUser();