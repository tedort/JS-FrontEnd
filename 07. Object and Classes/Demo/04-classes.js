class Cat {
    examCount = 0; // initialize property
    #internalValue = 'Secret'; // private property
    static value = 'Some static value';
    static #staticPrivate = 'Value that is private and staic'; // static private property

    constructor(name, breed, age) {
        this.name = name;
        this.breed = breed;
        this.age = age;
    }

    makeSound() {
        console.log(`${this.name} - Meow...`);
    }

    recordExam() {
        console.log(`${this.name} has been examined.`);
        this.examCount++;
    }

    static hasVaccines(cat) {
        return cat.examCount > 0;
    }

    // getter property
    get internalValue() {
        return this.#internalValue;
    }

    set internalValue(value) {
        // TODO: Check value
        this.#internalValue = value;
    }
}

const zuza = new Cat('Zuza', 'British Shorthair', 8);

console.log(zuza);

zuza.makeSound();
zuza.recordExam();

console.log(zuza.examCount);
console.log(zuza);

console.log('Is Zuza vaccinated? ->', Cat.hasVaccines(zuza));