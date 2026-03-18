import { fibonacci, fibonacciMemo } from "../src/math.js";

console.time("Без мемоізації");
console.log(fibonacci(35));
console.timeEnd("Без мемоізації");

console.time("З мемоізацією");
console.log(fibonacciMemo(35));
console.timeEnd("З мемоізацією");