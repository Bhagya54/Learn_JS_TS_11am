//private - # - Hidden data
//typescript - private

class Credentials{
    #apiKey//Private variable which are not accessed outside a class
    user;

    constructor(user,key){
        this.#apiKey=key;
        this.user=user;
    }

    getAuth(){
        return "Bearer " + this.#apiKey
    }
}

let cred = new Credentials("admin","secret_key_123")
console.log(cred.getAuth())
//console.log(cred.#apiKey)//Property '#apiKey' is not accessible outside class 'Credentials' because it has a private identifier
console.log(cred.user)