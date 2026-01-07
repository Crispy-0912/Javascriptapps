let number = 365;
let months = 30;
let year = 365;
let years = number / year;
console.log("Years:", years);
number = number % year;
console.log("Months:", number / months);
console.log("Days:", number % month);
