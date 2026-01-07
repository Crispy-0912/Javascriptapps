//Functions in js
function showmsg() {
  console.log("Hi");
}
showmsg();
//Function with parameters
function Sum(a, b) {
  console.log(a + b);
}
Sum(10, 30);
//Return a value from function
function Mul(c, d) {
  return c * d;
}
let x = Mul(10, 5);
console.log(x);
//ES6 new functions
//Arrow function
const Arraydemo = () => {
  console.log("Arraydemo");
};
Arraydemo();
//Arrow function with parameters
const AddNo = (y, z) => {
  console.log(y + z);
};
AddNo(10, 20);
//Arrow function in a simple way
const Addnums = (c, d) => c + d;
console.log(Addnums(10, 50));
const Mulnums = (l, m) => {
  return l * m;
};
//without return
console.log(Mulnums(50, 100));
const Mulnums1 = (n, p) => {
  n * p;
};
console.log(Mulnums(5, 100));
//Rest parameter
const print = (a, b, ...c) => {
  console.log(a);
  console.log(b);
  console.log(...c);
};
print(100, 200, 50);
//Default parameter
const Sum1 = (a, b = 20) => {
  console.log(a + b);
};
Sum1(40);

