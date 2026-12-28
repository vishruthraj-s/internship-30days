function getStudent(callback) {
    setTimeout(() => {
        console.log("1. Student details received");
        callback();
    }, 1000);
}

function getMarks(callback) {
    setTimeout(() => {
        console.log("2. Student marks received");
        callback();
    }, 1000);
}

function calculateResult(callback) {
    setTimeout(() => {
        console.log("3. Student result calculated");
        callback();
    }, 1000);
}

function displayResult() {
    console.log("4. Final result displayed!");
}

// Nested callbacks
getStudent(() => {
    getMarks(() => {
        calculateResult(() => {
            displayResult();
        });
    });
});