//Without clouser
let counter = 1; //Global variable
const counterResult = () => {
  let counter = 0; //Local variable
  counter += 1;
  return counter;
};
console.log(counterResult());
console.log(counterResult());
console.log(counterResult());
