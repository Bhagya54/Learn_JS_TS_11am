interface APIResponse<T>{
    responseCode:number;
    responseData:T
}

function wrapResponse<T>(code: number, data: T): APIResponse<T> {
    return { responseCode:code,responseData:data }
}


let userResponse = wrapResponse(200, "admin")
//APIResponse<string>
console.log(userResponse)

let flagResponse = wrapResponse(200, true)
//APIResponse<boolean>
console.log(flagResponse)

let locResponse = wrapResponse(200, { loc: "hyderabad", state: "telangana" })
//APIResponse<object>
console.log(locResponse)