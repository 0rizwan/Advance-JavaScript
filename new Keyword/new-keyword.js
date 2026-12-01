// NEW KEYWORD - Refer to the notes in Notes dir
// Example 1: Understanding the new keyword
{
    function Person(name, age) {
        this.name = name;
        this.age = age;
    }

    const person1 = new Person("Max", 25);

    console.log(person1);

    // Output:
    // Person { name: 'Max', age: 25 }
}

// Conceptually, new Person("Max", 25) does the following:
// Creates a new object.
// Connects the object's prototype to Person.prototype.
// Executes Person with this referring to the new object.
// Returns the new object, unless another object is explicitly returned.

// Example 2: Constructor returning an object
{
    function Person(name) {
        this.name = name;

        return {
            name: "John"
        };
    }

    const person1 = new Person("Max");

    console.log(person1.name);

    // Output: John
}

// Example 3: Constructor returning a primitive
{
    function Person(name) {
        this.name = name;

        return "Hello";
    }

    const person1 = new Person("Max");

    console.log(person1.name);

    // Output: Max
}

// Example 4: Arrow functions cannot be constructors
{
    const Person = (name) => {
        this.name = name;
    };

    // Uncomment to see the TypeError:
    // const person1 = new Person("Max");

    // Arrow functions cannot be used with new.
}