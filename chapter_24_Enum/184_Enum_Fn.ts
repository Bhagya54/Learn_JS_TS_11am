enum HTTPMethods{
Geto="GET",
Posto="POST",
Puto="PUT",
Deleto="DELETE"
}

function sendRequest(method:HTTPMethods,endpoint:string){
    console.log(method + " " + endpoint + "-> 200 OK")
}

sendRequest(HTTPMethods.Posto,"/api/users")
sendRequest(HTTPMethods.Geto,"/api/users/1")
sendRequest(HTTPMethods.Deleto,"/api/users/1")