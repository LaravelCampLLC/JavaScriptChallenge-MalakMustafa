// 1. clousre example with counter
function incrementCounter (){
    let counter = 0;
    return function (){
        counter ++;
        return counter
    };
}
const count = incrementCounter();
console.log("counter = " +count());
console.log("counter = " +count());
console.log("counter = " +count());
console.log("counter = " +count());

// 2. simple clousre with private variable
function outer (){
    let private_variable = "secret";
    return { 
        setValue: function (editVariable){
        private_variable = editVariable;
        },
        getValue: function (){
            return private_variable;
        }
    };
}
const obj = outer();
console.log("The variable before modify: " +obj.getValue());
obj.setValue ("variable modifyed");
console.log("The variable after modify: " +obj.getValue());

// 3. use clouser to create a function that adds a number
function createAdder (num){
    return function (){
        return 10 + num;
    }
}
const result = createAdder(8);
console.log("the result of sum 10 + number is: " +result());

// 4. callback with clousre
function delayedGreeting (msg, delay){
    return function () {
        setTimeout(() => {
            console.log(msg);
        }, delay)
    };
}
const display = delayedGreeting("Hello", 2000);
display();

// 5. function with clousre storing values
function trackList(){
    let list = [0, 1, 2];

    return{
        getValues: function (){
            return list;
        },
        addValue: function (value){
            list.push(value);
        }
    }
}
const store = trackList();
console.log(store.getValues());
store.addValue(5);
store.addValue(25);
console.log(store.getValues());

// 6. using closure for memoization
function fibMemoization() {
    let res = {};

    function fib (n) {
        if(n in res){
            return res[n];
       }
       else if(n <= 1){
            return n
        }
        res[n] = fib (n - 1) + fib(n -2);
        return res[n];
    }
    return fib;
}
const fib = fibMemoization();
console.log("Fibonacci of 10 is " +fib(10));

// 7. create a clousre for user authentication
function authenticate (pass){
    password = 1234;
    return function () {
        if (pass == password)
            console.log("The passwords matches");
        else
            console.log("The passwords don't matches")
    }
}
const match = authenticate(1234);
const notMatch = authenticate(124);
match();
notMatch();

// 8. clousre for setting multiple properties
function createPerson (name, age){
    return {
        getName: () => name,
        setName: (newName) => name = newName,
        getAge: () => age,
        setAge: (newAge) => age = newAge
    };
}
const person = createPerson("Salama", 25);
console.log("name: " +person.getName()+ ", age: " +person.getAge());
person.setName("Leen");
console.log("name after set new name: " +person.getName());

// 9. clousre for counting function calls
function callCounter (){
    let count = 0;
    return {
        counter: function(){
            count ++;
            return count;
        }
    }
}
const call = callCounter();
console.log("the function called " +call.counter()+ " times");
console.log("the function called " +call.counter()+ " times");

// 10. clousre for event handlers
function buttonClickHandler() {
    let clicked = 0;
    const button = document.getElementById("btn");
    return function (){
        button.addEventListener("click", function() {
            clicked ++;
            console.log(`The button clicked ${clicked} times`)
        });
    };
}
const clickedTimes = buttonClickHandler();
clickedTimes();