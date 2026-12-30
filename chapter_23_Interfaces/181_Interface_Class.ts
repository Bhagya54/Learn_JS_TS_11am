interface Executable{
    name:string;
    run():void;
    getStatus():string
}

class Testcase implements Executable{
    name: string;

    constructor(name:string){
        this.name=name
    }
    run(): void {
        console.log("Running the test:" + this.name)
    }
    getStatus(): string {
        return "PASS"
    }
    
}

let exe=new Testcase("Login with valid cred")
exe.run()
console.log(exe.getStatus())