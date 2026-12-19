class Person {
    constructor(name) {
        this.name = name;
    }

    display() {
        console.log(this.name);
    }
}

class Student extends Person {
    study() {
        console.log("Student is studying");
    }
}

let student = new Student("John");

student.display();
student.study();