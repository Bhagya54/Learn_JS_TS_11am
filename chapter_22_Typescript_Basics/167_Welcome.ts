let testName: string = "Login Test" //Type 'number' is not assignable to type 'string'.
function add(a: number, b: number) {
    return a + b
}

//testName=123;
console.log(add(14, 2))
//console.log(add("login","test")) //Argument of type 'string' is not assignable to parameter of type 'number'.