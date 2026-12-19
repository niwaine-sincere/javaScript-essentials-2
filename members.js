class Student{
    constructor(name,age){
        this.name = name;
        this.age = age;
    }
    display(){
        console.log(this.name);
        console.log(this.age);
    }
}

let std1 = new Student("sincere",22);
let std2 = new Student("sera",15);
let std3 = new Student("phillips",22);

std1.display();
std2.display();
std3.display();


class BankAccount {
    #balance = 1000;

    getBalance() {
        return this.#balance;
    }
}

let account = new BankAccount();

console.log(account.getBalance());