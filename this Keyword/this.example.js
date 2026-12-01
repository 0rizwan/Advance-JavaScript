// THIS KEYWORD
// Example 1: this inside an object method
{
    const person = {
        name: "John",

        greet: function () {
            console.log(this.name);
        }
    };

    person.greet();

    // Output: John
}

// Example 2: this inside a strict-mode standalone function
{
    "use strict";

    function showThis() {
        console.log(this);
    }

    showThis();

    // Output: undefined
}

// Example 3: this inside a constructor function
{
    function Person(name) {
        this.name = name;
    }

    const person1 = new Person("John");

    console.log(person1.name);

    // Output: John
}

// Example 4: this inside an arrow function
{
    const person = {
        name: "John",

        greet: function () {
            const showName = () => {
                console.log(this.name);
            };

            showName();
        }
    };

    person.greet();

    // Output: John
}

// Example 5: call()
{
    function greet() {
        console.log("Hello " + this.name);
    }

    const person = {
        name: "John"
    };

    greet.call(person);

    // Output: Hello John
}

// Example 6: apply()
{
    function introduce(city, country) {
        console.log(
            this.name + " lives in " + city + ", " + country
        );
    }

    const person = {
        name: "John"
    };

    introduce.apply(person, ["Mumbai", "India"]);

    // Output: John lives in Mumbai, India
}

// Example 7: bind()
{
    function greet() {
        console.log("Hello " + this.name);
    }

    const person = {
        name: "John"
    };

    const newFunction = greet.bind(person);

    newFunction();

    // Output: Hello John
}