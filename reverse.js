let numbers = [1,2,3,4,5,6,7,8,9]

console.log(numbers.reverse())

const num = numbers.reverse();
console.log(num)

let reverse = [];
for (const num of numbers) {
    reverse.unshift(num)
}
console.log(reverse)

for (let i = 0; i < numbers.length; i++){
    reverse.unshift(numbers[i])
}
console.log(reverse);

let under = []

for (let i = numbers.length -1; i >= 0;i--) {
    console.log(numbers[i]);
    under.push(numbers[i])
}
console.log(under)

let i = 0;

while (i < numbers.length) {
    reverse.unshift(numbers[i]);
    console.log(reverse);
    i++;
}
