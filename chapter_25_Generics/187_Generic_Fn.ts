function getFirstResult<T>(results:T[]){
    return results[0]!//promises the TS compiler that value is not null/not undefined
}

console.log(getFirstResult<string>(["Login","Registration","Checkout"]))
console.log(getFirstResult<number>([123,678,100]))
