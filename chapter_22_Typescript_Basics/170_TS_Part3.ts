function sayHello(msg:string):void{
    console.log(msg)
}
let a=sayHello("Hello how are you")
console.log(a)//undefined

function throwError():never{
    throw new Error("something went wrong")
}
throwError()

function infiniteLoop():never{
    while(true){

    }
}
infiniteLoop();//Unreachable code detected

