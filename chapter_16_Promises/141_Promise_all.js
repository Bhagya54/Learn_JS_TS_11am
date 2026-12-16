let checkAuth = Promise.resolve("Auth OK")
let checkDB = Promise.reject("DB not Working")
let checkCache = Promise.resolve("Cache OK")

Promise.all([checkAuth, checkDB, checkCache])
    .then(function (msg) {
        console.log(msg)
    })
    .catch(function (error) {
        console.log(error)
    })

Promise.allSettled([checkAuth, checkDB, checkCache])
        .then(function (results){
            results.forEach((result,index)=>{
                let val=result.status==='fulfilled'?result.value:result.reason
                console.log(`Testcase# ${index+1}:${val} -> ${result.status} `)
            })
        })
        .catch(function (error){
            console.log("Error",error)
        })

        //result={ status: 'fulfilled', value: 'Auth OK' }
        //result.status
        //result.value