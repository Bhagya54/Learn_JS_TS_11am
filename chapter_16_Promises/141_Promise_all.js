let checkAuth = Promise.resolve("Auth OK")
let checkDB = Promise.reject("DB Not Working")
let checkCache = Promise.resolve("Cache OK")

Promise.all([checkAuth, checkDB, checkCache])
    .then(function (msg) {
        console.log(msg)
    })
    .catch(function (error) {
        console.log(error)
    })
