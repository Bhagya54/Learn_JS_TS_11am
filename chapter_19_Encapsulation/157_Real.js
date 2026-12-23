class person {
    #child1;
    #child2;

    constructor(parent, child1, child2) {
        this.parent = parent;
        this.#child1 = child1;
        this.#child2 = child2
    }

    getChild1() {
        return this.#child1
    }

    getChild2() {
        return this.#child2
    }
}


let p1 = new person("Sara", "Jaas", "cherry")
console.log(p1.getChild1())
console.log(p1.parent)