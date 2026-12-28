const loginPromise = new Promise((resolve, reject) => {
    setTimeout(() => {
        const loginSuccess = true;

        if (loginSuccess) {
            resolve("User logged in successfully!");
        } else {
            reject("Login failed!");
        }
    }, 2000);
});

console.log("Checking login...");

loginPromise
    .then(result => {
        console.log("SUCCESS:", result);
        return "Loading user dashboard...";
    })
    .then(message => {
        console.log(message);
    })
    .catch(error => {
        console.log("ERROR:", error);
    })
    .finally(() => {
        console.log("Login process completed!");
    });