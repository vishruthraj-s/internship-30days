const studentPromise = new Promise((resolve, reject) => {
    setTimeout(() => {
        const marks = 85;

        if (marks >= 50) {
            resolve("Student Passed! Marks: " + marks);
        } else {
            reject("Student Failed! Marks: " + marks);
        }
    }, 2000);
});

console.log("Checking student result...");

studentPromise
    .then(result => {
        console.log("SUCCESS:", result);
    })
    .catch(error => {
        console.log("ERROR:", error);
    });