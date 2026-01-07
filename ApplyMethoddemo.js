//Apply method
//call method
const studentInfo = {
  sdetails: function (qualification, mobileNo) {
    return this.sid + " " + this.sname + " " + qualification + " " + mobileNo;
  },
};
const student = {
  sid: 11,
  sname: "Crispy Dony",
};
console.log(studentInfo.sdetails.apply(student, ["B.Tech", 7981272348]));
