//Loops in Javascript
//For loop
for (let i = 1; i <= 10; i++) {
  console.log("i=", i);
}
//while loop
let i = 1;
while (i <= 10) {
  console.log(i);
  i++;
}
//do-while loop
let k = 1;
do {
  console.log(k);
  k++;
} while (k <= 10);
//New loops in ES6
//For-in,For-of
//These loops are used to retrieve from iterables(string,array,object)
//For-of
const pro_name = ["Samsung", "Redmi", "Oppo", "Vivo"];
for (let names of pro_name) {
  console.log(names); //Retrieves the items in array
}
//for-in
const prod_name = ["Samsung", "Redmi", "Oppo", "Vivo"];
for (let names in prod_name) {
  console.log(names); //Retrieves indexes
}
let emp_info = { eid: 1001, ename: "Crispy", esal: 60000 };
for (let info in emp_info) {
  console.log(emp_info[info]); //Retrives the values-1001,Crispy,60000
}
//How to retrieve from string
let Clgname = "Vignan";
for (let name of Clgname) {
  console.log(name);
}
