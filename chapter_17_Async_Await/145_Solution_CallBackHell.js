function openBrowser() {
    return new Promise(function (resolve, reject) {
        resolve("Opening chrome browser")
    })
}

function goToLogin() {
    return new Promise(function (resolve, reject) {
        //code to open login page
        resolve("Opened Login page")
    })
}

function enterCredentials() {
    return new Promise(function (resolve, reject) {
        resolve("Enter username and password")
    })
}

function clickLoginButton() {
    return new Promise(function (resolve, reject) {
        resolve("Clicked Login button")
    })
}

async function E2E() {
    try {
        let msg1 = await openBrowser()
        console.log("Step1:", msg1)
        let msg2 = await goToLogin()
        console.log("Step2:", msg2)
        let msg3 = await enterCredentials()
        console.log("Step3:", msg3)
        let msg4 = await clickLoginButton()
        console.log("Step4:", msg4)
    }
    catch (error) {
        console.log("Error Caught:", error)
    }
    finally {
        console.log("Closing of the browser")
    }
}

E2E();