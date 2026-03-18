import { memoize } from "./memoize.js";

export const fibonacci = (n) => {
    if (n < 0) throw new Error("n >= 0");
    if (n <= 1) return n;
    return fibonacci(n - 1) + fibonacci(n - 2);
};

export const fibonacciMemo = memoize((n) => {
    if (n <= 1) return n;
    return fibonacciMemo(n - 1) + fibonacciMemo(n - 2);
});

export const factorial = (n) => {
    if (n < 0) throw new Error("n >= 0");
    if (n === 0) return 1;
    return n * factorial(n - 1);
};

export const isPrime = (n) => {
    if (n < 2) return false;

    for (let i = 2; i <= Math.sqrt(n); i++) {
        if (n % i === 0) return false;
    }
    return true;
};

export const range = (start, end, step = 1) => {
    if (step === 0) throw new Error("step != 0");

    const result = [];

    if (start <= end) {
        for (let i = start; i <= end; i += step) result.push(i);
    } else {
        for (let i = start; i >= end; i -= step) result.push(i);
    }

    return result;
};

export const clamp = (value, min, max) => {
    return Math.min(Math.max(value, min), max);
};