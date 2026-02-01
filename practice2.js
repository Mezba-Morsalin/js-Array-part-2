let numbers = [12, 98, 5, 41, 23, 78, 46];
let evenNumbers = [];
// For  Loop
for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] % 2 === 0) {
        evenNumbers.push(numbers[i]);
    }
}
console.log(evenNumbers);

// While Loop

let i = 0;
let evenNumbers2= [];

while(i < numbers.length) {
    if (numbers[i] % 2 === 0) {
        evenNumbers2.push(numbers[i]);
    }
    i++;
}
console.log(evenNumbers2)