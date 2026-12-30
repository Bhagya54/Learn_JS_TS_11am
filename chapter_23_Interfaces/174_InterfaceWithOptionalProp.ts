interface APIResponse{
    body:string;
    header?:object;
    duration?:number;
}

let resp1:APIResponse={
    body:"hello"
}

let resp2:APIResponse={
    body:"hello",
    header:{"Content-Type":"application/json"},
    duration:5000
}

resp1.body="hello this is an api"

console.log(resp1.body)
console.log(resp2.header)