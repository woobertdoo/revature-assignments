function addition(a, b) {
    console.log("addition");
    return a + b;
}

function subtraction(a, b) {
    console.log("subtraction");
    return a - b;
}

function multiplication(a, b) {
    console.log("multiplication")
    return a * b;
}

function division(a, b) {
    console.log("division")
    return a / b;
}

function calculator(a, b, operation) {
    console.log(operation(a, b));
}

calculator(20, 10, addition);
calculator(20, 10, subtraction);
calculator(20, 10, multiplication);
calculator(20, 10, division);