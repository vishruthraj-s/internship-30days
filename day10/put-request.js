// PUT Request using Fetch API

async function updateUser() {
    try {
        const response = await fetch(
            "https://jsonplaceholder.typicode.com/users/1",
            {
                method: "PUT",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    id: 1,
                    name: "Vishruth Raj",
                    username: "vishruth",
                    email: "vishruth@example.com"
                })
            }
        );

        if (!response.ok) {
            throw new Error("Failed to update user");
        }

        const user = await response.json();

        console.log("User Updated Successfully!");
        console.log("ID:", user.id);
        console.log("Name:", user.name);
        console.log("Username:", user.username);
        console.log("Email:", user.email);

    } catch (error) {
        console.log("Error:", error.message);
    }
}

updateUser();