//multi-line strings
//Backtick syntax
let desc = `Vignan's Lara Institute of Technology & Science (VLITS) is a private engineering college in Vadlamudi, Guntur, Andhra Pradesh,established in 2007. known for its quality tech education, AICTE / NAAC accredited status, and affiliation with JNTU Kakinada, offering B.Tech & M.Tech programs with a focus on industry - relevant skills, modern labs, and placements in IT companies, set in a campus providing good infrastructure, hostel, and sports facilities`;
console.log(desc);
//String interpolation
let name = "Crispy";
let surname = "Rudrapogu";
console.log(`${name} ${surname}`);
//Array destructing
let pname = ["Realme", "Vivo", "LG"];
let [brand1, brand2, brand3] = pname;
console.log(brand1);
console.log(brand2);
console.log(brand3);
//Object destructing
const movie_info = {
  movie_name: "Bahubali",
  director: "Rajamouli",
  producer: "Shobu",
};
let { movie_name, director, producer } = movie_info;
console.log(movie_name);
console.log(director);
console.log(producer);

