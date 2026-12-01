// CONSTRUCTOR FUNCTIONS - Refer to the notes in Notes dir
// Example 1: Creating objects using a constructor
{
    function Person(name, age) {
        this.name = name;
        this.age = age;
    }

    const person1 = new Person("Peter", 25);
    const person2 = new Person("John", 30);

    console.log(person1);
    console.log(person2);

    // person1: Person { name: 'Peter', age: 25 }
    // person2: Person { name: 'John', age: 30 }
}

// Example 2: Adding a method inside the constructor
{
    function Person(name) {
        this.name = name;

        this.greet = function () {
            console.log("Hello " + this.name);
        };
    }

    const person1 = new Person("Peter");
    const person2 = new Person("John");

    person1.greet();
    person2.greet();

    // Output:
    // Hello Peter
    // Hello John

    console.log(person1.greet === person2.greet);

    // Output: false
    // Each object gets a separate function.
}

// Example 3: Calling a constructor without new
{
    "use strict";

    function Person(name) {
        this.name = name;
    }

    // Uncomment the next line to see the TypeError.
    // const person1 = Person("Peter");

    // Correct:
    const person2 = new Person("Peter");

    console.log(person2.name);

    // Output: Peter
}