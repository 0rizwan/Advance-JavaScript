# JavaScript `this` Keyword

## 1. What is `this` in JavaScript?

`this` is a special keyword in JavaScript that refers to the object associated with the current function call.

**Important rule: The value of `this` depends on HOW a function is called, not where the function is written.**

Let's understand this with examples.

## 2. `this` inside an object method

When a function is called using an object and dot notation, `this` refers to the object before the dot.

```javascript
const person = {
    name: "Rizwan",

    greet: function () {
        console.log(this.name);
    }
};

person.greet();
```

**Output:**

```text
Rizwan
```

### How does it work?

When JavaScript executes:

```javascript
person.greet();
```

The function is called through `person`.

Therefore:

```javascript
this === person; // true
```

You can visualize it like this:

```text
person
  |
  | calls greet()
  |
  v
this = person
  |
  v
this.name = "Rizwan"
```

## 3. `this` inside a standalone function

When a regular function is called without an object, the value of `this` depends on strict mode.

### Example 1: Strict mode

```javascript
"use strict";

function showName() {
    console.log(this);
}

showName();
```

**Output:**

```text
undefined
```

Why?

Because a standalone function call in strict mode does not automatically assign the global object to `this`.

### Example 2: Non-strict mode

```javascript
function showName() {
    console.log(this);
}

showName();
```

In a traditional non-strict script, `this` refers to the global object (`globalThis`).

**Important:** In Node.js modules, top-level behavior can differ from traditional browser scripts. Always consider the execution environment.

## 4. `this` inside a constructor function

A constructor function is normally called using the `new` keyword.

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

### How does it work?

When we execute:

```javascript
const person1 = new Person("Rizwan", 25);
```

JavaScript creates a new object and calls `Person` with `this` referring to that new object.

Conceptually:

```text
person1 = {}

this = person1

this.name = "Rizwan"
this.age = 25

person1 = {
    name: "Rizwan",
    age: 25
}
```

We will understand the constructor function and `new` keyword in detail in separate notes.

## 5. `this` inside an arrow function

Arrow functions behave differently from regular functions.

**An arrow function does not have its own `this`.**

Instead, it inherits `this` from the surrounding scope.

Example:

```javascript
const person = {
    name: "Rizwan",

    greet: function () {
        const showName = () => {
            console.log(this.name);
        };

        showName();
    }
};

person.greet();
```

**Output:**

```text
Rizwan
```

### Why?

1. `person.greet()` is called through `person`.
2. Therefore, `this` inside `greet` refers to `person`.
3. `showName` is an arrow function.
4. It does not create its own `this`.
5. It uses the surrounding function's `this`.

Visualization:

```text
person.greet()
      |
      v
this = person
      |
      v
showName()  (Arrow function)
      |
      v
Inherits this from greet()
      |
      v
this.name = "Rizwan"
```

### Important comparison

Regular function:

```javascript
const showName = function () {
    console.log(this);
};
```

Arrow function:

```javascript
const showName = () => {
    console.log(this);
};
```

A regular function gets its `this` based on how it is called.

An arrow function inherits `this` from its surrounding lexical scope.

## 6. Changing `this` using call(), apply() and bind()

JavaScript provides three methods to explicitly control the `this` value of a regular function.

### call()

Calls a function immediately with a specified `this` value.

```javascript
function greet() {
    console.log("Hello " + this.name);
}

const person = {
    name: "Rizwan"
};

greet.call(person);
```

**Output:**

```text
Hello Rizwan
```

### apply()

Works like `call()`, but passes arguments as an array.

```javascript
function introduce(city, country) {
    console.log(this.name + " lives in " + city + ", " + country);
}

const person = {
    name: "Rizwan"
};

introduce.apply(person, ["Mumbai", "India"]);
```

**Output:**

```text
Rizwan lives in Mumbai, India
```

### bind()

Returns a new function with a permanently bound `this` value.

It does not execute the function immediately.

```javascript
function greet() {
    console.log("Hello " + this.name);
}

const person = {
    name: "Rizwan"
};

const boundGreet = greet.bind(person);

boundGreet();
```

**Output:**

```text
Hello Rizwan
```

### Difference between call(), apply() and bind()

| Method | Executes immediately? | Arguments |
|---|---|---|
| call() | Yes | Separate arguments |
| apply() | Yes | Array of arguments |
| bind() | No | Separate arguments; returns a function |

**Note:** `call()`, `apply()` and `bind()` cannot change the `this` value of an arrow function because arrow functions have lexical `this`.

## 7. Important rules to remember

1. `this` depends on how a regular function is called.
2. In `person.greet()`, `this` refers to `person`.
3. In a standalone strict-mode function call, `this` is `undefined`.
4. In a constructor call using `new`, `this` refers to the newly created object.
5. Arrow functions do not have their own `this`.
6. `call()`, `apply()` and `bind()` can control `this` for regular functions.

## 8. Quick revision

| Situation | Value of `this` |
|---|---|
| `person.greet()` | `person` |
| Standalone regular function in strict mode | `undefined` |
| Standalone regular function in traditional non-strict script | Global object |
| Constructor called with `new` | Newly created object |
| Arrow function | Inherited from surrounding scope |

## 9. Practice Questions

Try answering these before looking up the explanations.

### Question 1

```javascript
const user = {
    name: "Rizwan",

    show: function () {
        console.log(this.name);
    }
};

user.show();
```

What is the output?

### Question 2

```javascript
"use strict";

function test() {
    console.log(this);
}

test();
```

What will `this` refer to?

### Question 3

```javascript
const user = {
    name: "Rizwan",

    show: () => {
        console.log(this.name);
    }
};

user.show();
```

Will the arrow function's `this` refer to `user`?

### Question 4

```javascript
function Person(name) {
    this.name = name;
}

const p1 = new Person("Rizwan");

console.log(p1.name);
```

What does `this` refer to inside `Person`?

### Question 5

What is the difference between `call()`, `apply()` and `bind()`?

---

**End of this topic: JavaScript `this` Keyword.**

Next topic: Constructor Functions.