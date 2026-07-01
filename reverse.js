const numbers = [1, 2, 3, 4, 5];
// console.log(numbers.reverse()); // Output: [5, 4, 3, 2, 1]

const reversed = [];
for (let i = 0; i < numbers.length; i++) {
    console.log(numbers[i]);
    reversed.unshift(numbers[i]);
}
console.log(reversed); // Output: [5, 4, 3, 2, 1]