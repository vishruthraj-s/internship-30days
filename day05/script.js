
function calculate() {
    let num1 = Number(document.getElementById("num1").value);
    let num2 = Number(document.getElementById("num2").value);

    let operator = document.getElementById("operator").value;
    let result;

    if (
        document.getElementById("num1").value === "" ||
        document.getElementById("num2").value === ""
    ) {
        result = "Please enter both numbers.";
    } else {
        switch (operator) {
            case "+":
                result = num1 + num2;
                break;

            case "-":
                result = num1 - num2;
                break;

            case "*":
                result = num1 * num2;
                break;

            case "/":
                result = num2 === 0
                    ? "Cannot divide by zero"
                    : num1 / num2;
                break;

            case "%":
                result = num2 === 0
                    ? "Cannot divide by zero"
                    : num1 % num2;
                break;

            default:
                result = "Invalid operator";
        }
    }

    document.getElementById("result").textContent =
        "Result: " + result;
}
