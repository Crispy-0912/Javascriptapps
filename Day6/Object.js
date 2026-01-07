//Objects in js
const movie_info = {
  movie_title: "Akhanda",
  hero: "Balayya",
  director: "Boya",
};

//To get director name
console.log(movie_info.director);
console.log(movie_info["hero"]);

//for in
for (let info in movie_info) {
  console.log(movie_info[info]);
}

//Advanced methods
//Object.keys
Object.keys(movie_info).forEach((key) => {
  console.log(key);
});

//Object.values
Object.values(movie_info).forEach((values) => {
  console.log(values);
});

//Object.entries
Object.entries(movie_info).forEach((entries) => {
  console.log(entries[0] + ": " + entries[1]);
});

//Using for in
for (let [info, info_val] of Object.entries(movie_info)) {
  console.log(info + ": " + info_val);
}

//Nested object
const myObj = {
  name: "John",
  age: 30,
  cars: [
    { name: "Ford", models: ["Fiesta", "Focus", "Mustang"] },
    { name: "BMW", models: ["320", "X3", "X5"] },
    { name: "Fiat", models: ["500", "Panda"] },
  ],
};
console.log(myObj.cars[0].models);

//Cart object
const cart_items = {
  product: [
    { pid: 1001, pname: "Drone", price: 10000 },
    { pid: 1002, pname: "AC", price: 30000 },
  ],
  shipping_address: {
    street_name: "Sarada Colony",
    Area: "Guntur ",
    Pin_code: 522002,
  },
  user_info: { name: "Crispy", id: 101 },
};
console.log(cart_items.user_info.name);
