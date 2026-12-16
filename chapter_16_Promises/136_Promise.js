let order = new Promise(function (resolve, reject) {
    let orderStatus = true;
    if (orderStatus) {
        resolve("Order delivered successfully")
    }
    else {
        reject("Order cancelled due to rain ")
    }
})

//playwright - goto(),getTitle

//Register success handler
order.then(function (data) {
    console.log(data)
})
    .catch(function (error) {
        console.log(error)
    })