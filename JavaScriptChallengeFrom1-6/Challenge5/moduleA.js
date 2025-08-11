import { printB } from "./moduleB.js";

export function printA(){
    console.log("Hello, from A");
    printB();
}