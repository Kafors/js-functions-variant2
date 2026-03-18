import { fibonacciMemo, factorial, isPrime, range, clamp } from "../src/math.js";

console.assert(fibonacciMemo(10) === 55);
console.assert(factorial(5) === 120);
console.assert(isPrime(7) === true);
console.assert(isPrime(8) === false);
console.assert(JSON.stringify(range(1,5)) === "[1,2,3,4,5]");
console.assert(clamp(10, 0, 5) === 5);

console.log("✔ Всі тести пройдені");