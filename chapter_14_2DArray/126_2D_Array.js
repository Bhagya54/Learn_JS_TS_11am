let scores = [
    [85, 95, 78],
    [60, 45, 70],
    [95, 88, 92],
]

//Calculate row sum of a 2d array
let rowSum = scores.map(row => row.reduce((a, b) => a + b))
console.log("Row Sum:" + rowSum)

//Diagonal Sum
//left diagonal - 85+45+92 - 00,11,22 = i===j
//right diagonal - 78,95 - 02,20 = i+j=rowCount-1

let suiteResults = [
    ["login-pass", "register-pass", "logout-pass"],
    ["search-pass", "filter-fail", "sort-pass"],
    ["checkout-fail", "payment-fail", "confirm-pass"]
]

for (let row of suiteResults) {
    for (let col of row) {
        if (col.includes("fail")) {
            console.log("Failed Test:", col)
        }
    }
}