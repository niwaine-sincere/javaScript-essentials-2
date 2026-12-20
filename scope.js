//global scope

let name = "John";

function greet() {
    console.log(name);
}

greet();


//function scope

function display(){
    var age = 22;
   console.log(age);
 
}

display();

//block scope
if (true){
    let age = 22;
    const name = "john";

    console.log(age);
}