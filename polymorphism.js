class Animal{
    sound(){
        console.log("Animal makes sound");
    }
}

class Dog extends Animal{
    sound(){
        console.log("Dog barks");
    }
}

class Cat extends Animal{
    sound(){
        console.log("Cat meous");
    }
}

let d = new Dog();
let c = new Cat();

d.sound();
c.sound();