//single dimentional array
let arrA = [1, 2, 3, 4]
//console.log(arrA.length)

let grid = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
]
//Iterate over the matrix/grid
for (let r = 0; r < grid.length; r++) {//r=3<3
    for (let c = 0; c < grid[r].length; c++) {//c=3<3
        console.log(grid[r][c])//[2][2] ->9
    }
    console.log()
}
