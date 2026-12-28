async function fetchUsers() {
    try {
        console.log("Fetching users from API...");

        const response = await fetch(
            "https://jsonplaceholder.typicode.com/users"
        );

        if (!response.ok) {
            throw new Error("Failed to fetch users!");
        }

        const users = await response.json();

        console.log("\n===== USER LIST =====");

        users.forEach(user => {
            console.log(`
ID: ${user.id}
Name: ${user.name}
Email: ${user.email}
City: ${user.address.city}
------------------------
`);
        });

        console.log("Total Users:", users.length);

    } catch (error) {
        console.log("API Error:", error.message);
    }
}

fetchUsers();