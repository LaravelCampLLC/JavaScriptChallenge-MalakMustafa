// 1. create and import a simple modules
import { add } from './math.js';
console.log("the result of add 4 and 56: "+add(4, 56));

// 2. export and import multiple functions
import {sum, multiply, divide } from './utils.js';
console.log("the result of sum 88 and 10: "+sum(88, 10));
console.log("the result of multiply 88 and 10: "+multiply(88, 10));
console.log("the result of divide 88 and 10: "+divide(88, 10));

// 3. default export in modules
import { greet } from './msg.js';
console.log(greet());

// 4. module with object export
import { book } from './book.js'; 
console.log(`Title: ${book.title}`);
console.log(`Author: ${book.author}`);
console.log(`Price: ${book.price}`);

// 5. create a module with a constant
import { PI } from './circle.js';
function circumference (rad) {
    return 2 * PI * rad;
}
console.log(`The circumference of a circle with a radius 5 is: ${circumference(5)}`);

// 6. dynamic import in javascript
import { helper } from './helper.js';
function importHelper() {
    const button = document.getElementById("btn");
    button.addEventListener("click", function(){
        console.log(helper());
    });
}
importHelper();

// 7. module with named export
import { Circle, Square } from './shapes.js';
const c = new Circle();
const s = new Square();

// 8. create a simple calculater module
import { calAdd, calMultiply, calSubtract, calDivide } from './calculater.js';
console.log("Add: " +calAdd(5, 10));
console.log("multiply: " +calMultiply(5, 10));
console.log("Subtract: " +calSubtract(5, 10));
console.log("Divide: " +calDivide(5, 10));

// 9. Use Module with export and import to Split Code
import { addEmp, getEmp } from './employees.js';
import { printEmp } from './displayEmp.js';

addEmp("Ali", 20);
addEmp("Leen", 22);

const allEmployees = getEmp();
printEmp(allEmployees);

// 10. Module to Export a Method Inside an Object
import { methods } from './objectMethode.js';
methods.method1();
methods.method2();