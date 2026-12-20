//map()
let numbers = [2,4,6,8];
let doubled = numbers.map(num => num * 2);
console.log(doubled);


//filter()
let ages = [12,14,18,30];
let adults = ages.filter(age => age => 18);

console.log(adults);


//reduce()
let marks = [30,50,60,90];
let total = marks.reduce((sum,num) =>sum + num, 0);
console.log(total);


//forEach()
let fruits = ["Mango", "Apple", "Orange"];

fruits.forEach(fruit => {
    console.log(fruit);
});