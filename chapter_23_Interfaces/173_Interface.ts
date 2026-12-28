interface Testcase{
    id:number;
    name:string;
    status:string;
    duration:number;
}

let test1:Testcase={
    id: 34,
    name: "Login Test",
    status:"PASS",
    duration: 15000
}
console.log("TC#ID:",test1.id,"TestName:",test1.name,"Test Status:",test1.status)

let test2:Testcase={
    id: 23,
    name: "Register Test",
    status:"FAIL",
    duration: 17000
}
console.log("TC#ID:",test2.id,"TestName:",test2.name,"Test Status:",test2.status)