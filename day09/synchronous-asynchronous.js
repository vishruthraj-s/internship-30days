console.log("===== Synchronous Example =====");

console.log("Task 1");
console.log("Task 2");
console.log("Task 3");

console.log("\n===== Asynchronous Example =====");

console.log("Start");

setTimeout(() => {
    console.log("This executes after 2 seconds");
}, 2000);

console.log("End");