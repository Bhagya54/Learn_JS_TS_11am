function getString(name:string){
    return name;
}

console.log(getString("hello"))
//console.log(getString(123))//Argument of type 'number' is not assignable to parameter of type 'string'

//Using Generics
function getResult<T>(val:T){
    return val;
}

console.log(getResult<string>("hello"))
console.log(getResult<number>(123))