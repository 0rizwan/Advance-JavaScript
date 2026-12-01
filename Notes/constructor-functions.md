# JavaScript Constructor Functions

## 1. What is a Constructor Function?

A constructor function is a regular JavaScript function used to create and initialize multiple objects with the same structure.

Suppose we want to create three different users.

Without a constructor function:

```javascript
const user1 = {
    name: "Rizwan",
    age: 25
};

const user2 = {
    name: "John",
    age: 30
};

const user3 = {
    name: "David",
    age: 28
};
```

Here, we are manually creating every object.

Imagine creating 100 users. Writing the same structure again and again would be repetitive.

We can solve this problem using a constructor function.

## 2. Creating Our First Constructor Function

```javascript
function Person(name, age) {
    this.name = name;
    this.age = age;
}

const person1 = new Person("Rizwan", 25);
const person2 = new Person("John", 30);
const person3 = new Person("David", 28);

console.log(person1);
console.log(person2);
console.log(person3);
```

**Output:**

```text
Person { name: 'Rizwan', age: 25 }
Person { name: 'John', age: 30 }
Person { name: 'David', age: 28 }
```

The exact console display may vary depending on the JavaScript environment.

### Understanding the code step by step

First, we define the constructor:

```javascript
function Person(name, age) {
    this.name = name;
    this.age = age;
}
```

Here:

- `Person` is the constructor function.
- `name` and `age` are parameters.
- `this.name` creates a property on the object represented by `this`.
- `this.age` creates another property on that object.

Next:

```javascript
const person1 = new Person("Rizwan", 25);
```

This creates a new object and initializes its properties.

Conceptually, the resulting object looks like:

```javascript
const person1 = {
    name: "Rizwan",
    age: 25
};
```

Similarly:

```javascript
const person2 = new Person("John", 30);
```

Creates:

```javascript
const person2 = {
    name: "John",
    age: 30
};
```

We use the same constructor function to create multiple independent objects.

## 3. Why Do We Use Capital Letters?

You may have noticed that we wrote:

```javascript
function Person() {}
```

Instead of:

```javascript
function person() {}
```

JavaScript developers follow a naming convention:

- Constructor functions usually start with a capital letter.
- Normal functions usually start with a lowercase letter.

Examples:

```javascript
function Person() {}
function Employee() {}
function Student() {}
```

**Important:** Capitalization is only a convention. JavaScript does not require constructor functions to start with capital letters.

## 4. What Happens to `this` Inside a Constructor?

This is one of the most important concepts.

Consider:

```javascript
function Person(name, age) {
    this.name = name;
    this.age = age;
}

const person1 = new Person("Rizwan", 25);
```

When we call the constructor using `new`:

```javascript
new Person("Rizwan", 25);
```

JavaScript creates a new object and makes `this` refer to that object while the constructor executes.

Visualize it:

```text
          new Person("Rizwan", 25)
                     |
                     v
              New object created
                     |
                     v
                this = {}
                     |
                     v
          this.name = "Rizwan"
          this.age = 25
                     |
                     v
          {
             name: "Rizwan",
             age: 25
          }
                     |
                     v
              person1 receives it
```

Therefore:

```javascript
console.log(person1.name); // Rizwan
console.log(person1.age);  // 25
```

We will explore exactly how `new` works in the next file.

## 5. Constructor Functions Can Have Methods

We can also define methods inside a constructor function.

```javascript
function Person(name, age) {
    this.name = name;
    this.age = age;

    this.introduce = function () {
        console.log(
            "My name is " + this.name +
            " and my age is " + this.age
        );
    };
}

const person1 = new Person("Rizwan", 25);
const person2 = new Person("John", 30);

person1.introduce();
person2.introduce();
```

**Output:**

```text
My name is Rizwan and my age is 25
My name is John and my age is 30
```

### Important observation

Every time we create a new object, a new `introduce` function is created.

We can verify this:

```javascript
console.log(person1.introduce === person2.introduce);
```

**Output:**

```text
false
```

Why?

Because the function is created separately for every object.

This can consume unnecessary memory when we create many objects.

There is a better way to share methods using `prototype`.

We will understand that in the prototype topic.

## 6. What Happens If We Call a Constructor Without `new`?

Consider:

```javascript
"use strict";

function Person(name) {
    this.name = name;
}

const person1 = Person("Rizwan");

console.log(person1);
```

**Result:**

```text
TypeError
```

Why?

Because we called:

```javascript
Person("Rizwan");
```

Instead of:

```javascript
new Person("Rizwan");
```

Without `new`, JavaScript does not automatically create a new object.

In strict mode, `this` inside this standalone function call is `undefined`.

Therefore:

```javascript
this.name = name;
```

Throws a TypeError.

**Remember:** Use `new` when calling a constructor function.

## 7. Constructor Functions Are Still Normal Functions

A constructor function is not a special type of function.

For example:

```javascript
function Person(name) {
    this.name = name;
}
```

This is an ordinary JavaScript function.

The difference is how we use it.

```javascript
// Normal function call
Person("Rizwan");

// Constructor function call
new Person("Rizwan");
```

The second call uses `new`, which changes how JavaScript handles `this`, object creation, and the return value.

## 8. What If a Constructor Returns Something?

Normally, a constructor returns the newly created object automatically.

But there is an important exception.

### Example 1: Returning an object

```javascript
function Person(name) {
    this.name = name;

    return {
        name: "John"
    };
}

const person1 = new Person("Rizwan");

console.log(person1.name);
```

**Output:**

```text
John
```

Why?

Because when a constructor explicitly returns another object, that object replaces the automatically created one.

### Example 2: Returning a primitive value

```javascript
function Person(name) {
    this.name = name;

    return "Hello";
}

const person1 = new Person("Rizwan");

console.log(person1.name);
```

**Output:**

```text
Rizwan
```

Why?

Because a primitive return value such as a string, number, boolean, or `null` is ignored when using `new`.

The newly created object is returned instead.

## 9. Constructor Function vs Normal Function

| Feature | Normal function | Constructor function |
|---|---|---|
| Purpose | Perform a task | Initialize objects |
| Naming convention | Usually lowercase | Usually uppercase |
| Called with | Normal function call | Usually `new` |
| New object created automatically? | No | Yes, when called with `new` |
| `this` | Depends on how called | New object when called with `new` |

Remember that these are usage conventions, not two different JavaScript function types.

## 10. Constructor Functions vs ES6 Classes

JavaScript also provides classes as a more modern syntax for creating objects.

Constructor function:

```javascript
function Person(name, age) {
    this.name = name;
    this.age = age;
}

const person1 = new Person("Rizwan", 25);
```

Equivalent class syntax:

```javascript
class Person {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }
}

const person1 = new Person("Rizwan", 25);
```

Both approaches can create objects with the same properties.

Classes provide a cleaner syntax, but they still use JavaScript's prototype-based object model.

We will explore classes separately when learning inheritance.

## 11. Important Points to Remember

1. A constructor function is a regular function used to initialize objects.
2. Constructor names conventionally start with capital letters.
3. Use the `new` keyword when calling a constructor.
4. `this` refers to the newly created object during a constructor call with `new`.
5. Each object created by the constructor gets its own properties.
6. Methods defined inside the constructor are recreated for each object.
7. Methods can be shared through `prototype`.
8. Returning another object from a constructor replaces the automatically created object.
9. Returning a primitive value is ignored when using `new`.

## 12. Practice Questions

### Question 1

What is the output?

```javascript
function Person(name) {
    this.name = name;
}

const p1 = new Person("Rizwan");
const p2 = new Person("John");

console.log(p1.name);
console.log(p2.name);
```

### Question 2

What happens here?

```javascript
function Person(name) {
    this.name = name;
}

const p1 = Person("Rizwan");

console.log(p1);
```

Assume this code runs in a non-strict browser script.

### Question 3

What is the output?

```javascript
function Person(name) {
    this.name = name;

    this.greet = function () {
        console.log("Hello " + this.name);
    };
}

const p1 = new Person("Rizwan");
const p2 = new Person("John");

console.log(p1.greet === p2.greet);
```

### Question 4

What happens if a constructor function explicitly returns an object?

### Question 5

Why is it better to put shared methods on `prototype` instead of defining the same method inside every constructor call?

---

**End of this topic: Constructor Functions.**

**Next topic: The `new` Keyword.**