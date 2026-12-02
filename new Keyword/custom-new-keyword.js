// Manually reproducing what "new" keyword does under the hood

function Person(name, age) {
    this.name = name;
    this.age = age;
    // return { abc: "name" }
}

Person.prototype.introduce = function () {
    console.log(this.name, this.age);
};

const person1 = myNew(Person, "John", 25);
console.log(person1)

function myNew(constructor, ...args) {
    // Step 1: Create a new object
    const obj = {};

    // Step 2: Link prototype
    Object.setPrototypeOf(obj, constructor.prototype);

    // Step 3: Execute constructor with obj as this
    const result = constructor.apply(obj, args);

    // Step 4: Return object
    return result !== null && (typeof result === "object" || typeof result === "function")
        ? result
        : obj;
}