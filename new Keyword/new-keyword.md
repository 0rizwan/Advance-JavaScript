# JavaScript `new` Keyword

## 1. What is the `new` Keyword?

The `new` keyword is used to create a new object from a constructor function or class.

When we call a constructor function using `new`, JavaScript automatically:

1. Creates a new empty object.
2. Connects that object to the constructor's `prototype`.
3. Executes the constructor function with `this` referring to the new object.
4. Returns the new object, unless the constructor explicitly returns another object.

Let's understand each step with examples.

## 2. Basic Example

```javascript
function Person(name, age) {
    this.name = name;
    this.age = age;
}

const person1 = new Person("Rizwan", 25);

console.log(person1.name);
console.log(person1.age);
```

**Output:**

```text
Rizwan
25
```

Here:

- `Person` is the constructor function.
- `new` tells JavaScript to create a new object.
- `this.name` and `this.age` add properties to that new object.
- `person1` receives the newly created object.

## 3. What Exactly Happens When We Use `new`?

This is the most important section.

Consider:

```javascript
function Person(name, age) {
    this.name = name;
    this.age = age;
}

const person1 = new Person("Rizwan", 25);
```

Let's break this into four conceptual steps.

### Step 1: JavaScript creates an empty object

When we execute:

```javascript
new Person("Rizwan", 25);
```

JavaScript creates a new object.

Conceptually:

```javascript
const newObject = {};
```

At this point, the object has no own properties.

### Step 2: JavaScript connects the object to Person.prototype

Every regular constructor function normally has a `prototype` object.

For example:

```javascript
function Person() {}
```

JavaScript creates a prototype object associated with `Person`.

When we use `new`, the newly created object's internal prototype is connected to `Person.prototype`.

Conceptually:

```javascript
Object.setPrototypeOf(newObject, Person.prototype);
```

Now:

```javascript
Object.getPrototypeOf(newObject) === Person.prototype;
```

**Output:**

```text
true
```

This connection allows the new object to access properties and methods defined on `Person.prototype`.

We'll explore this connection in detail in the next topic.

### Step 3: JavaScript calls the constructor with `this`

Now JavaScript executes the constructor function.

```javascript
function Person(name, age) {
    this.name = name;
    this.age = age;
}
```

During this constructor call:

```javascript
this === newObject;
```

Therefore:

```javascript
this.name = "Rizwan";
this.age = 25;
```

The object now looks like:

```javascript
{
    name: "Rizwan",
    age: 25
}
```

### Step 4: JavaScript returns the new object

After the constructor finishes, JavaScript returns the newly created object automatically.

So:

```javascript
const person1 = new Person("Rizwan", 25);
```

Conceptually becomes:

```javascript
const person1 = newObject;
```

Final object:

```javascript
{
    name: "Rizwan",
    age: 25
}
```

## 4. Complete Visualization of the `new` Keyword

Let's connect all four steps.

Code:

```javascript
function Person(name, age) {
    this.name = name;
    this.age = age;
}

const person1 = new Person("Rizwan", 25);
```

Visualization:

```text
       new Person("Rizwan", 25)
                    |
                    v
        STEP 1: Create an object
                    |
                    v
                newObject
                    |
                    v
     STEP 2: Connect its prototype
                    |
                    v
       newObject ---> Person.prototype
                    |
                    v
      STEP 3: Execute constructor
                    |
                    v
            this = newObject
                    |
                    v
       this.name = "Rizwan"
       this.age = 25
                    |
                    v
       STEP 4: Return newObject
                    |
                    v
              person1
                    |
                    v
        { name: "Rizwan",
          age: 25 }
```

**Important:** This is a conceptual explanation of what `new` does. JavaScript engines don't necessarily execute these exact statements internally.

## 5. How Does `new` Connect to Prototype?

Let's understand why Step 2 is so important.

```javascript
function Person(name) {
    this.name = name;
}

Person.prototype.greet = function () {
    console.log("Hello " + this.name);
};

const person1 = new Person("Rizwan");

person1.greet();
```

**Output:**

```text
Hello Rizwan
```

Why can `person1` access `greet()`?

Because when we use `new`, JavaScript connects the new object's internal prototype to `Person.prototype`.

Visualize:

```text
person1
   |
   | [[Prototype]]
   v
Person.prototype
   |
   | contains greet()
   v
greet()
```

When JavaScript searches for `person1.greet`:

1. It checks whether `person1` has its own `greet` property.
2. It doesn't find one.
3. It checks `Person.prototype`.
4. It finds `greet`.
5. It executes the method.

This is called prototype-chain property lookup.

We'll study this properly in `04-prototype.md`.

## 6. What Happens If We Don't Use `new`?

Consider:

```javascript
"use strict";

function Person(name) {
    this.name = name;
}

const person1 = Person("Rizwan");

console.log(person1);
```

**Output:**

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

Without `new`:

- JavaScript does not automatically create an object.
- The function is called like a normal function.
- In strict mode, `this` is `undefined`.
- Assigning `this.name` causes a TypeError.

**Remember:** A constructor function does not automatically create a new object just because it is named `Person`. The `new` keyword makes the difference.

## 7. What Happens When a Constructor Returns Something?

There is an important rule about constructor return values.

### Case 1: Constructor returns an object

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

Because an explicitly returned object replaces the automatically created object.

### Case 2: Constructor returns a primitive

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

Because primitive return values are ignored when using `new`.

Examples of primitive values:

- String
- Number
- Boolean
- Undefined
- Null
- Symbol
- BigInt

The newly created object is returned instead.

**Remember this rule:**

| Constructor return value | What gets returned? |
|---|---|
| Object | Explicitly returned object |
| Function | Explicitly returned function |
| String | Newly created object |
| Number | Newly created object |
| Boolean | Newly created object |
| Undefined | Newly created object |
| Null | Newly created object |

## 8. Can We Use `new` With Arrow Functions?

No.

Arrow functions cannot be used as constructors.

Example:

```javascript
const Person = (name) => {
    this.name = name;
};

const person1 = new Person("Rizwan");
```

**Output:**

```text
TypeError: Person is not a constructor
```

Why?

Arrow functions do not have the internal capability required to be constructors.

They also do not have their own `this`.

Use a regular function or a class when you need a constructor.

## 9. Can We Use `new` With ES6 Classes?

Yes.

In fact, classes must be called using `new`.

```javascript
class Person {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }
}

const person1 = new Person("Rizwan", 25);

console.log(person1.name);
console.log(person1.age);
```

**Output:**

```text
Rizwan
25
```

Calling a class without `new` causes a TypeError.

```javascript
const person2 = Person("John", 30);
```

**Result:**

```text
TypeError
```

## 10. How Can We Check Whether an Object Was Created From a Constructor?

We can use the `instanceof` operator.

```javascript
function Person(name) {
    this.name = name;
}

const person1 = new Person("Rizwan");

console.log(person1 instanceof Person);
```

**Output:**

```text
true
```

Why?

Because `person1` has `Person.prototype` in its prototype chain.

We can also check the direct prototype connection:

```javascript
console.log(
    Object.getPrototypeOf(person1) === Person.prototype
);
```

**Output:**

```text
true
```

## 11. Important Points to Remember

1. `new` creates a new object.
2. It connects the new object's internal prototype to the constructor's current `prototype` object.
3. It calls the constructor with `this` referring to the new object.
4. It returns the new object automatically.
5. An explicitly returned object or function replaces the new object.
6. Primitive return values are ignored.
7. Arrow functions cannot be used with `new`.
8. Classes must be called with `new`.
9. `instanceof` can check whether a constructor's prototype appears in an object's prototype chain.

## 12. Practice Questions

### Question 1

What is the output?

```javascript
function Person(name) {
    this.name = name;
}

const p1 = new Person("Rizwan");

console.log(p1.name);
```

### Question 2

What does `new` do first when we call a constructor?

A. Executes the constructor.

B. Creates a new object.

C. Returns the object.

D. Deletes the prototype.

### Question 3

What is the output?

```javascript
function Person(name) {
    this.name = name;

    return {
        name: "John"
    };
}

const p1 = new Person("Rizwan");

console.log(p1.name);
```

### Question 4

Can we use `new` with an arrow function?

Why or why not?

### Question 5

What will this return?

```javascript
function Person(name) {
    this.name = name;
}

const p1 = new Person("Rizwan");

console.log(
    Object.getPrototypeOf(p1) === Person.prototype
);
```

---

**End of this topic: The `new` Keyword.**

Next topic: JavaScript Prototype and Prototype Chain.