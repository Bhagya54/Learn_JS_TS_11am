let testMatrix = [
    ["Login", "Pass", 200],
    ["Checkout", "Fail", 404],
    ["Search", "Pass", 200],
]

//How many testcases has been executed?
console.log("No. of testcases executed:", testMatrix.length)

//How many testcases were passed?
let passedCount = 0;

for (let i = 0; i < testMatrix.length; i++) {
    for (let j = 0; j < testMatrix[i].length; j++) {
        if (testMatrix[i][j] === "Pass") {
            passedCount += 1;//2
        }
    }
}

console.log("Passed Count:", passedCount)

//How many testcases were failed?
let failedCount = 0;

for (let i = 0; i < testMatrix.length; i++) {
    for (let j = 0; j < testMatrix[i].length; j++) {
        if (testMatrix[i][j] === "Fail") {
            failedCount += 1;//1
        }
    }
}

console.log("Failed Count:", failedCount)

//Get all the values
for (let i = 0; i < testMatrix.length; i++) {
    for (let j = 0; j < testMatrix[i].length; j++) {
        console.log(testMatrix[i][j])
    }
    console.log()
}

//process.stdout.write()
for (let row of testMatrix) {
    for (let cell of row) {
        process.stdout.write(cell + " ")
    }
   console.log()
}
