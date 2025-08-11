// 1. Using Module to Encapsulate Variables
import { incrementCounter } from "./counter.js";
incrementCounter();
incrementCounter();
incrementCounter();
incrementCounter();

// 2. ES6 Modules vs CommonJS
import { sum } from "./ES6.js";
console.log(sum(3, 4));

// 3. Re-exporting Modules
import { areaC } from "./shape.js";
import { areaS } from "./shape.js";
console.log(areaC(5));
console.log(areaS(5));

// 4. Module with Lazy Loading
const button = document.getElementById("btn");
button.addEventListener("click", async () => {
    const module = await import('./lazyModule.js'); 
    module.sayHello(); 
});

// 5. Circular Dependencies in Modules
import { printA } from "./moduleA.js";
printA();

// 6.  Mixing Named and Default Exports
import { name } from "./name&default.js";
import defaultName from "./name&default.js";

console.log(name);
console.log(defaultName);

// 7. Encapsulating Configuration in a Module
import { url, timeout, retryCount } from './config.js';
console.log(`Fetching from ${url} with timeout ${timeout} ms, retries: ${retryCount}`);

// 8. Async Functions in Modules
import { fetchData } from './fetchData.js';

async function main() {
  try {
    const data = await fetchData('https://jsonplaceholder.typicode.com/todos/1');
    console.log(data);
  } catch (error) {
    console.error('Fetch error:', error);
  }
}
main();

// 9.  Named Imports with Aliases
import { calAdd as sum2, calSubtract as difference } from './calculater.js';
console.log(`The sum is ${sum2(7, 5)}, and the sub is ${difference(7, 5)}`);

// 10. Module to Handle User Input
import { getUserInput } from './input.js';

button.addEventListener('click', () => {
  const userInput = getUserInput('myInput');
  console.log('User input:', userInput);
});
