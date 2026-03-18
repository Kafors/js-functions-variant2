import { fibonacciMemo, factorial, isPrime, range, clamp } from "../src/math.js";

console.log("Fibonacci:", fibonacciMemo(10));
console.log("Factorial:", factorial(5));
console.log("Prime:", isPrime(7));
console.log("Range:", range(1, 10, 2));
console.log("Clamp:", clamp(15, 0, 10));