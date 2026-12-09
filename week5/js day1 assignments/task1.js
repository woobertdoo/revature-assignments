function calculateInterest(prinicpal, rate, time) {
    return (prinicpal * rate * time) / 100;
}

const principal = 100
let interest = calculateInterest(principal, 0.5, 100); 
console.log(`Principal: ${principal} | Interest: ${interest} | New Balance: ${principal + interest}`);