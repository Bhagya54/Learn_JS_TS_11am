class Car {
    //CAB - constructor,attribute,behaviour
    constructor(name, brand) {
        this.name = name
        this.brand = brand
    }

    //attribute

    //behaviour
    drive() {
        console.log("Driving the car:", this.name)
    }

}

const tesla = new Car("Model Y ", "Tesla")
tesla.drive()

const maruti = new Car("Baleno", "maruti")
maruti.drive()