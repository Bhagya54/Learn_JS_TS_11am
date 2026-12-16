let apiCall = new Promise(function (resolve, reject) {
    reject("500 error")
})

apiCall.then(function (data) {
    console.log(data)
    console.log(data.status)
    console.log(data.body.ename)
}).catch(function (error) {
    console.log(error)
})

