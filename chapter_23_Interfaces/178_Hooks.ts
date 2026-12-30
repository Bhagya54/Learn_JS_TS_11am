interface TestHooks{
    (testName:string):void
}

let beforeHook:TestHooks=(testName)=>console.log("[Before] Setting up: " + testName)
let afterHook:TestHooks=(testName)=>console.log("[After] Tear Down: " + testName)


interface Testcase{
    id:number;
    name:string;
    status:string;
    duration:number;
}

let tc1:Testcase={
    id: 123,
    name: "Login with valid credentials",
    status: "Pass",
    duration: 2000
}

let tc2:Testcase={
    id: 456,
    name: "Login with invalid credentials",
    status: "Fail",
    duration: 5000
}

beforeHook("Login Test")
console.log(`TC# ${tc1.id}: ${tc1.name}-> ${tc1.status} -> ${tc1.duration}`)
afterHook("Login Test")