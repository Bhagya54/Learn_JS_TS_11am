async function testapi() {
    try {
        await Promise.reject("503")
    }
    catch (error) {
        console.log("Error:", error)
    }
    finally {
        console.log("Clean Up!")
    }
}

testapi();