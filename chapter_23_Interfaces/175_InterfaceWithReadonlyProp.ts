interface APIResponse{
    readonly statusCode:number
    body:string;
    header?:object;
    duration?:number;
}

//readonly - can't modify(reassign) the values
//? - optional

let resp1:APIResponse={
    statusCode: 400,
    body: "admin"
}

resp1.body="normal user"
//resp1.statusCode=200

console.log("Status:" + resp1.statusCode)
console.log("Duration:" + resp1.duration)

