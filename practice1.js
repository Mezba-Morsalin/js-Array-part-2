// Task 1

// For loop

let colors = ['red', 'blue', 'green', 'yellow', 'orange'];
let reverse = [];

for(let i = 0; i < colors.length; i++) {
    reverse.unshift(colors[i]);
}
console.log(reverse);

let reverse1 = []
for (let i = colors.length -1;i >= 0; i--) {
    reverse1.push(colors[i]);
}
console.log(reverse1);

// while Loop

let i = 0;
let reverse2 = [];

while(i < colors.length) {
    reverse2.unshift(colors[i]);
    i++;
}
console.log(reverse2);
let reverse3 = []
let i2 = colors.length-1;
while (i2 >= 0) {
    reverse3.push(colors[i2]);
    i2--;
}
console.log(reverse3);