// JavaScript Error Handling

function calculateResult(marks) {

    try {

        if (marks < 0 || marks > 100) {
            throw new Error("Marks must be between 0 and 100");
        }

        console.log("Marks:", marks);

        if (marks >= 50) {
            console.log("Result: PASS");
        } else {
            console.log("Result: FAIL");
        }

    } catch (error) {

        console.log("Error:", error.message);

    } finally {

        console.log("Result checking completed.\n");

    }
}

// Test cases

calculateResult(85);
calculateResult(35);
calculateResult(150);