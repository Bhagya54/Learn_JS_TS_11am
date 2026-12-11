/*
*
* *
* * *
* * * *
*/

let n=10
for(let i=1;i<=n;i++){//i=2
    for(let j=1;j<=i;j++){//j=2
        process.stdout.write("* ")
    }
    console.log()
}

/*
1
2 3
4 5 6
7 8 9 10
*/

n=4;
let count =1;
for(let i=1;i<=n;i++){//i=2
    for(let j=1;j<=i;j++){//j=1
        process.stdout.write(count + " ")
        count++
    }
    console.log()
}