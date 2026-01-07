//With clouser
let counter = 1; //Global variable
const counterResult = (() => {
  let counter = 0; //Local variable
  return function () {
    counter += 1;
    return counter;
  };
})(); //self invoking function
console.log(counterResult());
console.log(counterResult());
console.log(counterResult());
