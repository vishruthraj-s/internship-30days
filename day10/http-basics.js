// HTTP Methods

const methods = [
    "GET",
    "POST",
    "PUT",
    "PATCH",
    "DELETE"
];

console.log("HTTP Methods:");

methods.forEach((method) => {
    console.log(method);
});

// Example API request information

const request = {
    method: "GET",
    url: "https://jsonplaceholder.typicode.com/users",
    contentType: "application/json"
};

console.log("\nAPI Request:");
console.log("Method:", request.method);
console.log("URL:", request.url);
console.log("Content Type:", request.contentType);