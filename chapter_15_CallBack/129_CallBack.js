function orderReady(){
    console.log("Normal Fn: Your order is ready")
}

function placeOrder(item,callback){
    console.log("Placed an order for the item",item)
    callback();
}

//first way - directly pass the fn as an argument
placeOrder("Burger",orderReady)

//second way - directly pass the anonymous fn
placeOrder("Pizza",function (){
    console.log("Anonymous Fn: Your order is ready")
})

//third way - pass it as an arrow fn
placeOrder("Momos",() => {
    console.log("Arrow Fn: Your order is ready")
})