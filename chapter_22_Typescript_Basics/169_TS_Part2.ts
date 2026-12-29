//Primitive Datatypes - number,string,boolean,undefined,null
let name: string = "Gopi"
let age: number = 23;
let pi: number = 3.14;
let distance_to_moon: number = 2321434343;
let isActive: boolean = true
let nullValue: null = null
let undefinedVal: undefined;
console.log(typeof undefinedVal)

//Array
let number: number[] = [12, 23, 45]
let numberStr: Array<string> = ["abc", "xyz"]
console.log(number[1])

//any(better to avoid)
let anything: any = "hello"
anything = 34;
console.log(anything.toUpperCase()) //no compile error because of any, but crashes at runtime: anything is now a number

//unknown - safer than any
let unknownVal: unknown = "hello"
unknownVal = 56;
if (typeof unknownVal === "string") {
    console.log(unknownVal.toUpperCase())
}
else {
    console.log("Not a string")
}

//arrow fn
let mul = (a: number, b: number) => a * b
console.log(mul(12, 5))

//javascript object
let user: { name: string, age: number } = { name: "raj", age: 23 }
console.log(user.name)
console.log(user["age"])
