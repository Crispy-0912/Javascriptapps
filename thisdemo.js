//this keyword
const empInfo = {
  firstname: "Crispy Dony",
  lastname: "Rudrapogu",
  fullname: function () {
    return this.firstname + " " + this.lastname;
  },
};
console.log(empInfo.fullname());
