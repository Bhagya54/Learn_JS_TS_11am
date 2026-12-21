class Testcase {
    constructor(name, status, priority) {
        this.name = name;
        this.status = status;
        this.priority = priority;
    }

    //method
    display() {
        console.log(this.name,"->",this.status,"->",this.priority)
    }
}

let LoginTestcase=new Testcase("Login Test","PASS","P1")
LoginTestcase.display()

let RegisterTestcase=new Testcase("Register Test","FAIL","P0")
RegisterTestcase.display();