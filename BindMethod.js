//Bind Method
const movieInfo = {
  movieDetails: function () {
    return this.heroName + " " + this.villianName;
  },
};
const pushpa = {
  heroName: "Bhaii",
  villianName: "Fahad",
};
let result = movieInfo.movieDetails.bind(pushpa);
console.log(result());
