//Promises chaining
const ticketBooking = () => {
  return new Promise((resolve, reject) => {
    resolve("Ticket booked");
  });
};
const Popcorn = (msg) => {
  return new Promise((resolve, reject) => {
    resolve(msg + "Get popcorn");
  });
};
const Coke = (msg) => {
  return new Promise((resolve, reject) => {
    resolve(msg + "Get coke");
  });
};
ticketBooking()
  .then((result) => {
    return Popcorn(result);
  })
  .then((result) => {
    return Coke(result);
  })
  .then((result) => {
    console.log("Movie" + result);
  })
  .catch((error) => {
    console.log(error);
  });
