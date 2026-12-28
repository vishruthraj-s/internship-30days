// DELETE Request using Fetch API

async function deleteUser() {
    try {
        const response = await fetch(
            "https://jsonplaceholder.typicode.com/users/1",
            {
                method: "DELETE"
            }
        );

        if (!response.ok) {
            throw new Error("Failed to delete user");
        }

        console.log("User Deleted Successfully!");

        console.log("Status Code:", response.status);

    } catch (error) {
        console.log("Error:", error.message);
    }
}

deleteUser();