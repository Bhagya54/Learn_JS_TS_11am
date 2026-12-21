class Person {
    //constructor
    constructor() {
        console.log("Called when object is created")
    }

    //attributes
    name;
    email;
    salary;
    address;


    //Behaviour
    walk() { }
    talk() { }
    sleep() { }
}

const p1 = new Person()
p1.name = "hari";
console.log(p1.name)
p1.walk();
p1.talk();


//p1 - object reference
//new Person() - object
