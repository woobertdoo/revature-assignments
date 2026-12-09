function evenOrOdd(num) {
    if (num % 2 == 0) {
        return "Even";
    } else {
        return "Odd";
    }
}

let num = 5;
console.log(`${num} is ${evenOrOdd(num)}`);