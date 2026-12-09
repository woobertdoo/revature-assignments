function findBiggestOfThree(a, b, c) {
    if (a >= b) {
        if (a >= c) {
            return a;
        } else if (b >= c) {
            return b;
        } else {
            return c;
        }
    } else {
        if (b >= c) {
            return b;
        } else {
            return c;
        }
    }
}

let num1 = 5;
let num2 = 3; 
let num3 = 9;
console.log(`Biggest of ${num1}, ${num2}, and ${num3} is ${findBiggestOfThree(num2, num1, num3)}`);