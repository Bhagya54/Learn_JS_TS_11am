const { start } = require("node:repl");

function apiCall(name) {
    return new Promise(function (resolve, reject) {
        setTimeout(() => {
            resolve(name)
        }, 2000);
    })
}

async function sequentialTest() {
    let startTime = Date.now();
    console.log("Starting the tests - Time:", new Date().toLocaleTimeString())//12:05:45
    let r1 = await apiCall("Login");
    console.log("Step 1:", r1)
    let r2 = await apiCall("Dashboard");
    console.log("Step 2:", r2)
    let r3 = await apiCall("Report");
    console.log("Step 3:", r3)
    let endTime = Date.now();
    console.log("Ending the tests - Time:", new Date().toLocaleTimeString())
    console.log("Time Taken:", (endTime - startTime) / 1000, "seconds")
}

sequentialTest()

//Date.now() returns a number: milliseconds since Jan 1, 1970 UTC (Unix epoch)
/*
new Date().toLocaleTimeString():Returns string. Current local time only, no date. 
Format depends on system locale.

Examples:

en-US: "3:45:12 PM"
en-GB / en-IN 24h-style locales: "15:45:12"
*/