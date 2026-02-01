let statement = 'I am a hard working person'
let splits = statement.split(" ")
// console.log(splits);
let empty = [];

for (const name of splits) {
    empty.unshift(name)
}
// console.log(empty)

let result = empty.join(" ")
console.log(result);