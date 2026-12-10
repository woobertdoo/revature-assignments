function addition(a, b) {
    return a + b;
}

function subtraction(a, b) {
    return a - b;
}

function multiplication(a, b) {
    return a * b;
}

function division(a, b) {
    return a / b;
}

function calculator(a, b, operation) {
    console.log("Calculating...");
    console.log(operation(a, b));
}

calculator(20, 10, addition);
calculator(20, 10, subtraction);
calculator(20, 10, multiplication);
calculator(20, 10, division);