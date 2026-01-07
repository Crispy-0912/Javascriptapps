function App() {
  const name = "Crispy";
  const age = 20;
  console.log(`My name is ${name} and my age is ${age}`);
}
App();
const App1 = () => {
  const name = "Chandana";
  const age = 60;
  console.log(`My name is ${name} and my age is ${age}`);
};
App1();
const nums = [100, 200, 300, 400];

const result1 = nums.map((n) => n * 2);

console.log(result1);
const result2 = nums.map((n) => ({
  val: n,
  sq: n * n * n,
}));
console.log(result2);
function isEven(n) {
  return n % 2 === 0;
}
const result3 = nums.filter(isEven);
console.log(result3);
const users = [
  { name: "A", age: 100 },
  { name: "B", age: 50 },
  { name: "C", age: 10 },
];
const result4 = users.filter((u) => u.age >= 18);
console.log(result4);
const nums2 = [1, 1, 100];
function sum(acc, n) {
  return acc + n;
}
const result5 = nums2.reduce(sum, 100);
console.log(result5);
const result6 = nums2.reduce((total, num) => total + num, 100);
console.log(result6);
