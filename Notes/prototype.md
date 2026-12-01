# JavaScript Prototype and Prototype Chain

## 1. What is a Prototype in JavaScript?

JavaScript uses a mechanism called **Prototypal Inheritance**.

Every ordinary JavaScript object has an internal link to another object called its prototype.

An object can access properties and methods from its prototype, even if those properties and methods are not directly present on the object itself.

Let's understand this with an example.

```javascript
const person = {
    name: "Rizwan"
};

console.log(person.name);
console.log(person.toString());
```

**Output:**

```text
Rizwan
[object Object]
```

Notice something interesting.

We only created one property:

```javascript
name: "Rizwan"
```

But we can also access:

```javascript
person.toString()
```

Where did `toString()` come from?

It is inherited from `Object.prototype`.

This is the basic idea of prototypes.

## 2. What is Object.prototype?

JavaScript provides a built-in object called `Object.prototype`.

It contains commonly inherited methods such as:

- `toString()`
- `hasOwnProperty()`
- `isPrototypeOf()`
- `propertyIsEnumerable()`

Let's check:

```javascript
const person = {
    name: "Rizwan"
};

console.log(
    Object.getPrototypeOf(person) === Object.prototype
);
```

**Output:**

```text
true
```

This means the prototype of our `person` object is `Object.prototype`.

Visualize it:

```text
person
  |
  | [[Prototype]]
  v
Object.prototype
  |
  v
null
```

The prototype of `Object.prototype` is `null`.

That means the prototype chain ends there.

## 3. What is `__proto__`?

`__proto__` is a legacy accessor that lets us get or set an object's internal prototype.

Example:

```javascript
const person = {
    name: "Rizwan"
};

console.log(person.__proto__ === Object.prototype);
```

**Output:**

```text
true
```

Here:

- `person` is an object.
- `person.__proto__` gives us its prototype.
- `Object.prototype` is that prototype.

However, the recommended modern way to access an object's prototype is:

```javascript
Object.getPrototypeOf(person);
```

To change the prototype, prefer:

```javascript
Object.setPrototypeOf(person, anotherObject);
```

Changing prototypes after object creation is generally discouraged for performance reasons.

## 4. Difference Between `.prototype` and `.__proto__`

This is one of the most confusing concepts for JavaScript beginners.

Let's understand it carefully.

Consider:

```javascript
function Person(name) {
    this.name = name;
}

const person1 = new Person("Rizwan");
```

Now check these:

```javascript
console.log(Person.prototype);
console.log(person1.__proto__);
```

Both refer to the same object.

```javascript
console.log(Person.prototype === person1.__proto__);
```

**Output:**

```text
true
```

### What is Person.prototype?

`Person.prototype` is an object associated with the constructor function `Person`.

It is the object that instances created using `new Person()` are linked to by default.

### What is person1.__proto__?

`person1.__proto__` gives us the internal prototype of the instance `person1`.

### Comparison

| Property | Meaning |
|---|---|
| `Person.prototype` | Prototype object associated with the constructor |
| `person1.__proto__` | Legacy accessor to the instance's internal prototype |
| `Object.getPrototypeOf(person1)` | Modern way to get the instance's prototype |

Important:

```javascript
person1.prototype;
```

**Output:**

```text
undefined
```

Why?

Because ordinary instances do not automatically have a `.prototype` property.

`.prototype` is normally found on constructor functions that are constructable, not on the instances they create.

## 5. What is the `constructor` Property?

Whenever we create a normal constructor function:

```javascript
function Person() {}
```

JavaScript automatically creates an associated prototype object.

That prototype object normally has a `constructor` property pointing back to the constructor function.

Let's check:

```javascript
console.log(Person.prototype.constructor === Person);
```

**Output:**

```text
true
```

Now create an object:

```javascript
const person1 = new Person();

console.log(person1.constructor === Person);
```

**Output:**

```text
true
```

Why does this work?

Because `person1` inherits the `constructor` property from `Person.prototype`.

Visualize it:

```text
Person function
     |
     | .prototype
     v
Person.prototype
     |
     | constructor
     v
   Person

person1
     |
     | [[Prototype]]
     v
Person.prototype
```

Important:

`constructor` is an ordinary property. It is not a special mechanism that creates objects.

It can also be changed or overwritten.

## 6. Adding Methods to Prototype

Now let's understand why prototypes are useful.

Suppose we have:

```javascript
function Person(name) {
    this.name = name;

    this.greet = function () {
        console.log("Hello " + this.name);
    };
}

const person1 = new Person("Rizwan");
const person2 = new Person("John");

console.log(person1.greet === person2.greet);
```

**Output:**

```text
false
```

Why?

Because every time we create an object, a new `greet` function is created.

This is unnecessary if every object needs to perform the same task.

We can solve this using `prototype`.

```javascript
function Person(name) {
    this.name = name;
}

Person.prototype.greet = function () {
    console.log("Hello " + this.name);
};

const person1 = new Person("Rizwan");
const person2 = new Person("John");

person1.greet();
person2.greet();

console.log(person1.greet === person2.greet);
```

**Output:**

```text
Hello Rizwan
Hello John
true
```

Why is the output `true`?

Because both objects access the same `greet` function from `Person.prototype`.

Visualization:

```text
person1                 person2
   |                       |
   | [[Prototype]]         | [[Prototype]]
   |                       |
   +-----------+-----------+
               |
               v
        Person.prototype
               |
               v
             greet()
```

Both objects share the same function instead of creating separate copies.

**Important:** When an inherited method is called as `person1.greet()`, `this` refers to `person1`, not `Person.prototype`.

## 7. How Does the Prototype Chain Work?

JavaScript uses the prototype chain to find properties and methods.

Let's understand this with an example.

```javascript
const person = {
    name: "Rizwan"
};

console.log(person.name);
console.log(person.toString());
console.log(person.unknownProperty);
```

**Output:**

```text
Rizwan
[object Object]
undefined
```

How does JavaScript find these properties?

When we execute:

```javascript
person.name;
```

JavaScript:

1. Checks whether `person` has its own `name` property.
2. Finds it.
3. Returns `"Rizwan"`.

When we execute:

```javascript
person.toString();
```

JavaScript:

1. Checks whether `person` has its own `toString` property.
2. Doesn't find it.
3. Checks its prototype, `Object.prototype`.
4. Finds `toString()`.
5. Returns the result.

When we execute:

```javascript
person.unknownProperty;
```

JavaScript:

1. Checks `person`.
2. Checks `Object.prototype`.
3. Reaches `null`.
4. Doesn't find the property.
5. Returns `undefined`.

This process is called **Prototype Chain Lookup**.

## 8. Complete Prototype Chain With Constructor Functions

Consider:

```javascript
function Person(name) {
    this.name = name;
}

Person.prototype.greet = function () {
    console.log("Hello " + this.name);
};

const person1 = new Person("Rizwan");
```

The prototype chain looks like this:

```text
person1
   |
   | [[Prototype]]
   v
Person.prototype
   |
   | [[Prototype]]
   v
Object.prototype
   |
   | [[Prototype]]
   v
null
```

Let's verify it.

```javascript
console.log(
    Object.getPrototypeOf(person1) === Person.prototype
);

console.log(
    Object.getPrototypeOf(Person.prototype) === Object.prototype
);

console.log(
    Object.getPrototypeOf(Object.prototype) === null
);
```

**Output:**

```text
true
true
true
```

Remember this chain:

`person1 → Person.prototype → Object.prototype → null`

## 9. Own Properties vs Inherited Properties

An object can have two types of accessible properties:

1. Own properties.
2. Inherited properties.

Example:

```javascript
function Person(name) {
    this.name = name;
}

Person.prototype.country = "India";

const person1 = new Person("Rizwan");

console.log(person1.name);
console.log(person1.country);
```

**Output:**

```text
Rizwan
India
```

Here:

- `name` is an own property of `person1`.
- `country` is an inherited property from `Person.prototype`.

### How to check own properties?

Use:

```javascript
console.log(person1.hasOwnProperty("name"));
console.log(person1.hasOwnProperty("country"));
```

**Output:**

```text
true
false
```

### Difference between hasOwnProperty() and in

```javascript
console.log("name" in person1);
console.log("country" in person1);
```

**Output:**

```text
true
true
```

Why?

Because:

- `hasOwnProperty()` checks only the object's own properties.
- `in` checks both own and inherited properties.

A modern alternative to `hasOwnProperty()` is:

```javascript
Object.hasOwn(person1, "name");
```

## 10. What is Property Shadowing?

Property shadowing happens when an object gets its own property with the same name as a property on its prototype.

Example:

```javascript
function Person() {}

Person.prototype.name = "Default Name";

const person1 = new Person();
const person2 = new Person();

console.log(person1.name);
console.log(person2.name);
```

**Output:**

```text
Default Name
Default Name
```

Now:

```javascript
person1.name = "Rizwan";

console.log(person1.name);
console.log(person2.name);
```

**Output:**

```text
Rizwan
Default Name
```

Why?

Because this statement:

```javascript
person1.name = "Rizwan";
```

Creates an own `name` property on `person1`.

It does not modify the prototype property.

Visualization:

```text
Before assignment:

person1                  person2
   |                        |
   +-----------+------------+
               |
               v
        Person.prototype
               |
               v
       name = "Default Name"


After person1.name = "Rizwan":

person1                  person2
   |                        |
   | own name               |
   v                        |
 "Rizwan"                   |
                            |
                            v
                    Person.prototype
                            |
                            v
                    name = "Default Name"
```

### What happens when we delete the own property?

```javascript
delete person1.name;

console.log(person1.name);
```

**Output:**

```text
Default Name
```

Why?

Because JavaScript no longer finds an own `name` property on `person1`, so it searches the prototype again.

## 11. Difference Between Object.keys(), hasOwnProperty() and in

Let's understand these three methods.

```javascript
function Person(name) {
    this.name = name;
}

Person.prototype.country = "India";

const person1 = new Person("Rizwan");
```

### Object.keys()

Returns the enumerable own property names.

```javascript
console.log(Object.keys(person1));
```

**Output:**

```text
["name"]
```

It doesn't include inherited properties.

### hasOwnProperty()

Checks whether a property belongs directly to the object.

```javascript
console.log(person1.hasOwnProperty("name"));
console.log(person1.hasOwnProperty("country"));
```

**Output:**

```text
true
false
```

### in operator

Checks whether a property exists on the object or anywhere in its prototype chain.

```javascript
console.log("name" in person1);
console.log("country" in person1);
```

**Output:**

```text
true
true
```

## 12. Can We Change an Object's Prototype?

Yes, JavaScript provides:

```javascript
Object.setPrototypeOf()
```

Example:

```javascript
const parent = {
    greet: function () {
        console.log("Hello from parent");
    }
};

const child = {
    name: "Rizwan"
};

Object.setPrototypeOf(child, parent);

child.greet();
```

**Output:**

```text
Hello from parent
```

Why?

Because `child` now inherits from `parent`.

We can verify:

```javascript
console.log(Object.getPrototypeOf(child) === parent);
```

**Output:**

```text
true
```

Note: For normal object creation, prefer `Object.create()` or constructor/class patterns rather than changing prototypes after an object has already been created.

## 13. Object.create()

`Object.create()` creates a new object with a specified prototype.

Example:

```javascript
const personPrototype = {
    greet: function () {
        console.log("Hello " + this.name);
    }
};

const person1 = Object.create(personPrototype);

person1.name = "Rizwan";

person1.greet();
```

**Output:**

```text
Hello Rizwan
```

Here:

- `personPrototype` contains the shared method.
- `person1` is created with `personPrototype` as its prototype.
- `person1` can access `greet()` through the prototype chain.

We can verify:

```javascript
console.log(
    Object.getPrototypeOf(person1) === personPrototype
);
```

**Output:**

```text
true
```

## 14. Prototype vs Class

JavaScript classes are built on top of the prototype system.

Example:

```javascript
class Person {
    constructor(name) {
        this.name = name;
    }

    greet() {
        console.log("Hello " + this.name);
    }
}

const person1 = new Person("Rizwan");
const person2 = new Person("John");

person1.greet();
person2.greet();

console.log(person1.greet === person2.greet);
```

**Output:**

```text
Hello Rizwan
Hello John
true
```

Why is the last output `true`?

Because class methods are placed on `Person.prototype` and shared by instances.

We can verify:

```javascript
console.log(
    Object.getPrototypeOf(person1) === Person.prototype
);
```

**Output:**

```text
true
```

This is why understanding prototypes is important even when working with modern JavaScript classes.

## 15. Important Points to Remember

1. Every ordinary object has an internal prototype link.
2. `Object.prototype` contains commonly inherited methods.
3. `__proto__` is a legacy accessor for an object's prototype.
4. `Object.getPrototypeOf()` is the recommended way to read an object's prototype.
5. `Person.prototype` is the prototype object associated with a constructor.
6. `person1.__proto__` and `Person.prototype` normally refer to the same object when `person1` is created using `new Person()`.
7. `person1.prototype` is normally `undefined`.
8. The `constructor` property normally points back to the constructor function.
9. Shared methods should generally be placed on the prototype.
10. JavaScript searches the prototype chain when a property is not found on the object itself.
11. `hasOwnProperty()` checks own properties only.
12. The `in` operator checks own and inherited properties.
13. Property shadowing occurs when an object has its own property with the same name as an inherited property.
14. JavaScript classes also use prototypes.

## 16. Final Revision: How Everything Connects

Let's connect all four topics.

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

Now understand each part:

### 1. Constructor function

```javascript
function Person(name) {
    this.name = name;
}
```

Defines how a new person object should be initialized.

### 2. `this`

```javascript
this.name = name;
```

Refers to the new object when the constructor is called using `new`.

### 3. `new`

```javascript
const person1 = new Person("Rizwan");
```

Creates the object, connects its prototype, executes the constructor, and returns the object.

### 4. Prototype

```javascript
Person.prototype.greet = function () {
    console.log("Hello " + this.name);
};
```

Adds a shared method that all instances can access.

### Final visualization

```text
             Person
               |
               | .prototype
               v
        Person.prototype
               |
               | greet()
               |
               v
            person1
               |
               | [[Prototype]]
               |
               +------> Person.prototype

person1 has its own:
    name = "Rizwan"

person1 inherits:
    greet()
```

**This is the foundation of JavaScript's prototype-based inheritance.**

## 17. Practice Questions

### Question 1

What is the output?

```javascript
function Person(name) {
    this.name = name;
}

Person.prototype.greet = function () {
    console.log("Hello " + this.name);
};

const p1 = new Person("Rizwan");

p1.greet();
```

### Question 2

What is the output?

```javascript
function Person() {}

const p1 = new Person();

console.log(p1.prototype);
console.log(Person.prototype);
```

### Question 3

What is the difference between these two?

```javascript
Person.prototype
```

```javascript
person1.__proto__
```

### Question 4

What is the output?

```javascript
function Person() {}

Person.prototype.name = "Default";

const p1 = new Person();

p1.name = "Rizwan";

console.log(p1.name);
console.log(Person.prototype.name);
```

### Question 5

What is the output?

```javascript
function Person() {}

Person.prototype.country = "India";

const p1 = new Person();

console.log(p1.hasOwnProperty("country"));
console.log("country" in p1);
```

### Question 6

What is the output?

```javascript
function Person() {}

Person.prototype.greet = function () {
    console.log("Hello");
};

const p1 = new Person();
const p2 = new Person();

console.log(p1.greet === p2.greet);
```

### Question 7

What is the difference between `Object.keys()` and the `in` operator?

### Question 8

What is the prototype chain of an object created using:

```javascript
function Person() {}

const p1 = new Person();
```

### Question 9

What happens when we execute this?

```javascript
function Person() {}

const p1 = new Person();

delete p1.constructor;

console.log(p1.constructor === Person);
```

### Question 10

Why do we add shared methods to `Person.prototype` instead of defining them inside the constructor function?

---

**End of this topic: JavaScript Prototype and Prototype Chain.**