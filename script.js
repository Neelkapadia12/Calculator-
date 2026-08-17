const display = document.getElementById("display");


// Add number or operator
function appendValue(value) {

    if (
        display.value === "0" &&
        ![".", "+", "-", "*", "/", "%"].includes(value)
    ) {
        display.value = value;
    }
    else {
        display.value += value;
    }
}


// Clear calculator
function clearDisplay() {
    display.value = "0";
}


// Delete last character
function deleteLast() {

    if (display.value.length > 1) {
        display.value = display.value.slice(0, -1);
    }
    else {
        display.value = "0";
    }
}


// Calculate result
function calculate() {

    try {

        let expression = display.value.replace(/%/g, "/100");

        let result = Function("return " + expression)();

        if (!Number.isFinite(result)) {
            display.value = "Error";
        }
        else {
            display.value = result;
        }

    }
    catch {
        display.value = "Error";
    }
}


// Keyboard support
document.addEventListener("keydown", function(event) {

    const key = event.key;

    // Numbers and operators
    if ("0123456789.+-*/%".includes(key)) {
        appendValue(key);
    }

    // Enter = Calculate
    else if (key === "Enter" || key === "=") {
        calculate();
    }

    // Backspace = Delete
    else if (key === "Backspace") {
        deleteLast();
    }

    // Escape = Clear
    else if (key === "Escape") {
        clearDisplay();
    }

});