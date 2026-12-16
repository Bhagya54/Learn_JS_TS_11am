let apiCall = new Promise(function (resolve, reject) {
    resolve({
        status: 200,
        body:
        {
            eid: 123,
            ename: "kishore"
        }
    })
})

apiCall.then(function (data) {
    console.log(data)
    console.log(data.status)
    console.log(data.body.ename)
}).catch(function (error) {
    console.log(error)
})

