class BankAccount{
    #balance=0;

    deposit(amount){
        if(amount>0){
            this.#balance +=amount
        }
    }

    getBalance(){
        return this.#balance;//controlled access
    }

}

const b1=new BankAccount();
//console.log(b1.#balance)
b1.deposit(4000)
b1.deposit(3000)
console.log(b1.getBalance())