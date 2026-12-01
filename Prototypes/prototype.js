// PROTOTYPE - Refer to the notes in Notes dir
// Example 1: Understanding Person.prototype
{
    function Person(name) {
        this.name = name;
    }

    console.log(Person.prototype);

    // Person.prototype is an object associated
    // with the constructor function.
}

// Example 2: Understanding proto
{
    function Person(name) {
        this.name = name;
    }

    const person1 = new Person("John");

    console.log(
        person1.__proto__ === Person.prototype
    );

    // Output: true

    console.log(
        Object.getPrototypeOf(person1) === Person.prototype
    );

    // Output: true
}

// Example 3: Difference between prototype and proto
{
    function Person() {}

    const person1 = new Person();

    console.log(Person.prototype);

    console.log(person1.__proto__);

    console.log(person1.prototype);

    // Output:
    // Person.prototype: an object
    // person1.__proto__: the same prototype object
    // person1.prototype: undefined
}

// Example 4: Understanding constructor property
{
    function Person() {}

    const person1 = new Person();

    console.log(Person.prototype.constructor === Person);

    // Output: true

    console.log(person1.constructor === Person);

    // Output: true
}

// Example 5: Adding a method to prototype
{
    function Person(name) {
        this.name = name;
    }

    Person.prototype.greet = function () {
        console.log("Hello " + this.name);
    };

    const person1 = new Person("John");
    const person2 = new Person("John");

    person1.greet();
    person2.greet();

    // Output:
    // Hello John
    // Hello John

    console.log(person1.greet === person2.greet);

    // Output: true
}

// Example 6: Prototype chain
{
    function Person(name) {
        this.name = name;
    }

    const person1 = new Person("John");

    console.log(
        Object.getPrototypeOf(person1) === Person.prototype
    );

    // Output: true

    console.log(
        Object.getPrototypeOf(Person.prototype) === Object.prototype
    );

    // Output: true

    console.log(
        Object.getPrototypeOf(Object.prototype) === null
    );

    // Output: true
}

// Example 7: Own properties and inherited properties
{
    function Person(name) {
        this.name = name;
    }

    Person.prototype.country = "India";

    const person1 = new Person("John");

    console.log(person1.name);
    // Output: John

    console.log(person1.country);
    // Output: India

    console.log(person1.hasOwnProperty("name"));
    // Output: true

    console.log(person1.hasOwnProperty("country"));
    // Output: false

    console.log("country" in person1);
    // Output: true
}

// Example 8: Property shadowing
{
    function Person() {}

    Person.prototype.name = "Default";

    const person1 = new Person();
    const person2 = new Person();

    console.log(person1.name);
    // Output: Default

    person1.name = "John";

    console.log(person1.name);
    // Output: John

    console.log(person2.name);
    // Output: Default

    delete person1.name;

    console.log(person1.name);
    // Output: Default
}

// Example 9: Object.keys()
{
    function Person(name) {
        this.name = name;
    }

    Person.prototype.country = "India";

    const person1 = new Person("John");

    console.log(Object.keys(person1));

    // Output: [ 'name' ]
}

// Example 10: Object.create()
{
    const personPrototype = {
        greet: function () {
            console.log("Hello " + this.name);
        }
    };

    const person1 = Object.create(personPrototype);

    person1.name = "John";

    person1.greet();

    // Output: Hello John

    console.log(
        Object.getPrototypeOf(person1) === personPrototype
    );

    // Output: true
}

// Example 11: This example combines constructor functions, this, new and prototype.
{
    function Person(name, age) {
        this.name = name;
        this.age = age;
    }

    Person.prototype.greet = function () {
        console.log(
            "Hello, my name is " + this.name
        );
    };

    Person.prototype.getAge = function () {
        console.log("My age is " + this.age);
    };

    const person1 = new Person("Rizwan", 25);
    const person2 = new Person("John", 30);

    person1.greet();
    person1.getAge();

    person2.greet();
    person2.getAge();

    console.log(person1.greet === person2.greet);

    // Output:
    // Hello, my name is Rizwan
    // My age is 25
    // Hello, my name is John
    // My age is 30
    // true
}

// Final Visualization
//                  Person
//                    |
//                    | .prototype
//                    v
//              Person.prototype
//                    |
//                    | greet()
//                    | getAge()
//                    |
//           +--------+--------+
//           |                 |
//           v                 v
//        person1           person2
//           |                 |
//           | [[Prototype]]   | [[Prototype]]
//           |                 |
//           +--------+--------+
//                    |
//                    v
//              Person.prototype

// Remember:
// person1 and person2 have their own name and age.
// Both share greet() and getAge().
// this refers to the object calling the method.
// new creates the objects and connects their prototypes.

