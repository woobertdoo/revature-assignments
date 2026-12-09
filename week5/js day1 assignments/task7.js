let arr = [12, 5, 8, 21, 3];
let sum = arr.reduce((s, n) => s + n, 0);
let max = Math.max(...arr);
let evens = arr.filter((x) => x % 2 == 0);

console.log(`Array: ${arr}`);
console.log(`Sum of elements: ${sum}`);
console.log(`Max element: ${max}`);
console.log(`Even elements: ${evens}`);