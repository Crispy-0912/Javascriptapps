//Events in js
//Event logic
function sample() {
  alert("Hiiiiiiiiiiiiiiiiiiiiiiiiiiii");
}
let btnval = document.getElementById("demo");
btnval.addEventListener("click", sample);
function sample1() {
  alert("Helllllloooooooooooooooooooooooooo");
}
let btn_val = document.getElementById("demo1");
btn_val.addEventListener("click", sample1);
//Mouse Hover
let headervalue = document.getElementById("header");
const mousehover = () => {
  headervalue.style.color = "blue";
};
let mouseout = () => {
  headervalue.style.color = "";
};
headervalue.addEventListener("mousehover", mousehover);
headervalue.addEventListener("mouseout", mouseout);
let inputvalue = document.getElementById("ip");
let pvalue = document.getElementById("p1");
const inputLogic = () => {
  let uservalue = inputvalue.ariaValueMax;
  pvalue.textContent = uservalue;
};
inputvalue.addEventListener("inputvalue", inputvalue);
