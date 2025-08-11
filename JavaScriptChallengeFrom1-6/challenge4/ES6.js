// 1. Replace var with let and const
const name = "Alice";
let age = 25;
let isStudent = true;

// 2. Arrow Function to Calculate Sum
const sum = (a, b) => a +b;
console.log(`The sum is ${sum(7, 10)}`);

// 3. Use Arrow Function for String Concatenation
const concat = (str1, str2) => str1 + str2;
console.log(`The concatinaction of two strings is ${concat("java", "script")}`);

// 4. Convert Callback to Arrow Function
const greet = (name) => "Hello, " +name;

// 5. Use let and const in Loops
let i;
for (i = 0; i < 5; i++){
    console.log(i);
}

// 6. Create a Simple Class with Constructor
class Person {
    constructor (name, age){
        this.name = name;
        this.age = age;
    }
}
const p = new Person("Jood", 20);
console.log(`The name is: ${p.name} and the age is: ${p.age}`);

//  7. Inheritance in JavaScript
class Vehicle {
  constructor(make, model) {
    this.make = make;
    this.model = model;
  }

  drive() {
    console.log(`The ${this.make} ${this.model} is driving.`);
  }
}

class Car extends Vehicle {
  honk() {
    console.log("Honk!");
  }
}

const myCar = new Car("Toyota", "2024");
myCar.drive(); 
myCar.honk();  

// 8. Destructuring Assignment for Arrays
const numbers = [10, 20, 30];
const [first, second] = numbers;
console.log(first);  
console.log(second); 


// 9. Destructuring Assignment for Arrays
const person = { personName: "Zena", personAge: 30, personCity: "New York" };
const { personName, personAge } = person;
console.log(personName); 
console.log(personAge);  

// 10. Template Literals for Dynamic Strings
function literals (name, age){
    return `My name is ${name} and I am ${age} years old`;
}
console.log(literals("Malak", 25));