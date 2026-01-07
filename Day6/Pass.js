const users = [
  { name: "A", marks: 40, att: 20 },
  { name: "B", marks: 70, att: 30 },
  { name: "C", marks: 90, att: 20 },
  { name: "D", marks: 77, att: 23 },
];
const Pass = users.filter((u) => u.marks >= 35);
const Fail = users.filter((u) => u.marks < 35);
console.log("Pass:", Pass);
console.log("Fail:", Fail);
const total = users
  .filter((s) => s.att === 20)
  .map((s) => s.att)
  .reduce((sum, m) => sum + m, 0);
console.log(total);
const total1 = users
  .filter((s) => s.att === 30)
  .map((s) => s.att)
  .reduce((sum, m) => sum + m, 0);
console.log(total1);
const total2 = users
  .filter((s) => s.att > 20 && s.att < 30)
  .map((s) => s.att)
  .reduce((sum, m) => sum + m, 0);
console.log(total2);
