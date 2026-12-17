function greet() {
    console.log("Welcome to JavaScript");
}

greet();
function add() {
    let a = 10;
    let b = 20;

    console.log(a + b);
}

add();

function multiply(a, b) {
    return a * b;
}

let result = multiply(5, 4);

console.log(result);

let students = ["John", "Mary", "Peter", "James"];

console.log(students);

let teachers = ["John", "Mary", "Peter"];

console.log(students[0]);
console.log(students[1]);
console.log(students[2]);

let pupils = ["John", "Mary", "Peter"];

for (let i = 0; i < students.length; i++) {
    console.log(students[i]);
}