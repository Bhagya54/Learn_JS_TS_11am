class ICICI {
    #balance

    constructor(name, balance) {
        this.name = name;
        this.#balance = balance
    }

    getBalance() {
        return this.#balance
    }

    setBalance(newBalance, isCashier) {
        if (isCashier) {
            this.#balance = newBalance
        }
        else {
            console.log("Not allowed")
        }
    }
}

const i1 = new ICICI("Hari", 1000);
console.log(`Balance of ${i1.name} is ${i1.getBalance()}`)
i1.setBalance(5000, true)
console.log(`Balance of ${i1.name} is ${i1.getBalance()}`)