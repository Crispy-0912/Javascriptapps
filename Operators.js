//Operators in JavaScript
//Arithmetic Operators
let a = 10;
let b = 20;
console.log("Sum:" + a + b);
console.log("Sub:" + a - b);
console.log("Mul:" + a * b);
console.log("Div:" + a / b);
console.log("ModDiv:" + (a % b));
//Tricky
console.log(a + b + "Hi"); //30Hi
console.log("Hi" + a + b); //Hi1020
console.log("20" - "10"); //10
console.log("20" * "10");
console.log("20" / "2");
console.log("20" / 2);
console.log("30" / "Hi"); //Not a number(NaN)
//Comparison Operator
let c = 20; //literal syntax
console.log(b == c); //true
console.log(b === c); //true
let d = new Number(20); //object syntax
console.log(b == d); //true
console.log(b === d); //false
