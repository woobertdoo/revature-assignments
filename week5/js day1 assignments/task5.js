function factorial(n) {
    let final = 1;
    for (i = n; i > 1; i++) {
        final *= n;
    }
    return final;
}

let n = 5;
console.log(`${n}! = ${factorial(n)}`);