class TestDataStorage<T> {
    items: T[] = []

    add(item: T) {
        this.items.push(item)
    }

    getAll(): T[] {
        return this.items;
    }

    getFirst(): T {
        return this.items[0]!
    }

    count(): number {
        return this.items.length;
    }
}

let statusCodeStore = new TestDataStorage<number>
statusCodeStore.add(200)
statusCodeStore.add(404)
statusCodeStore.add(201)
console.log("Status Codes:" + statusCodeStore.getAll())
console.log("First Status Codes:" + statusCodeStore.getFirst())
console.log("Status Codes Count:" + statusCodeStore.count())

let testNameStore = new TestDataStorage<string>
testNameStore.add("Login Test")
testNameStore.add("Register Test")
testNameStore.add("Checkout Test")
console.log("Tests:" + testNameStore.getAll())
console.log("First Test:" + testNameStore.getFirst())
console.log("Tests Count:" + testNameStore.count())
