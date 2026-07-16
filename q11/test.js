const calculator = require("./index");

console.log("Addition:", calculator.add(10, 5));

console.log("Subtraction:", calculator.sub(10, 5));

console.log("Multiplication:", calculator.mul(10, 5));

console.log("Division:", calculator.div(10, 5));

console.log("Division by Zero:", calculator.div(10, 0));