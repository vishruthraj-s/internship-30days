// HTTP Status Codes and Headers

async function checkAPI() {
    try {
        const response = await fetch(
            "https://jsonplaceholder.typicode.com/users"
        );

        console.log("Status Code:", response.status);
        console.log("Status Text:", response.statusText);
        console.log("Request Successful:", response.ok);

        console.log("\nResponse Headers:");

        console.log(
            "Content-Type:",
            response.headers.get("content-type")
        );

        console.log("\nResponse Data:");

        const users = await response.json();

        console.log("Total Users:", users.length);

    } catch (error) {
        console.log("Error:", error.message);
    }
}

checkAPI();