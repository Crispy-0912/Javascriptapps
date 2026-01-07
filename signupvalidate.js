//Validation logic
function validate() {
  //Request data gathering logic
  let username = document.getElementById("username").value;
  let password = document.getElementById("password").value;
  let regex = /[a-z][A-Z]/; //regular expression
  let confirmpassword = document.getElementById("confirmpassword").value;
  let mobileno = document.getElementById("mobileno").value;
  let nbregex = /[0-9]{10}/;
  let email = document.getElementById("email").value;
  //Validation logic
  if (username == "") {
    alert("Please enter username:");
    return false;
  }
  if (password == "") {
    alert("Please enter password:");
    return false;
  }
  if (password.length < 8 || password.length > 12) {
    alert("Password should be minimum 8 characters and maximum 12 characters");
    return false;
  }
  if (regex.test("password")) {
    alert(
      "Password should be combination of small letters,capital letters and numbers"
    );
    return false;
  }
  if (confirmpassword != password) {
    alert("Password does not match");
  }
  if (mobileno == "") {
    alert("Please enter mobile number");
    return false;
  }
  if (mobileno.length < 10) {
    alert("Mobile number should be 10 digits");
    return false;
  }
  if (!nbregex.test(mobileno)) {
    alert("Mobile number should contain 10 digits");
    return false;
  }
  if (email == "") {
    alert("Please enter email");
    return false;
  }
  return true;
}
