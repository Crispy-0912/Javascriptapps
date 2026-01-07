//Arrays in js
//Ways to create array
let p_name = ["Realme", "Samsung", "LG", "Vivo"]; //Literal syntax
let price = new Array(10000, 50000, 40000, 60000); //Object syntax

//To get array values
console.log(p_name[2]);
for (let name of p_name) {
  console.log(name);
}

//Using for each method
let name = p_name.forEach((val) => {
  console.log(val);
});

//To add elements
//Push/unshift/splice method
p_name.push("Oneplus");
console.log(p_name);
p_name.unshift("Redmi");
console.log(p_name);
p_name.splice(3, 0, "Oppo", "iPhone");
console.log(p_name);
p_name.splice(3, 1, "Oppo", "iPhone");
console.log(p_name);

//To delete elements
//pop/shift/splice/delete method
p_name.pop("iPhone");
console.log(p_name); //Deletes last element
p_name.shift("Oppo");
console.log(p_name);
/*delete p_name[3];
console.log(p_name);*/

//To retrive portion of array
//Slice method
console.log(p_name.slice(2, 4));
console.log(p_name.slice(-4, -2));

//To search
console.log(p_name.indexOf("LG"));
console.log(p_name);

//Sort
console.log(p_name.sort());
console.log(p_name.reverse());

//Array advanced method(ES6)
//REDUCE method
let sum2 = price.reduce((total, val) => {
  return total + val;
});
console.log(sum2);

//Map
let offer_price = price.map((val) => {
  return val - 5000;
});
console.log(offer_price);

//To concat
let pname = ["POCO", "Moto"];
console.log(p_name.concat(pname));

//Spread operator
let brands = [...p_name, ...pname];
console.log(brands);
