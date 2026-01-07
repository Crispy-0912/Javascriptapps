//Validation logic
function validate() {
  //Request data gathering logic
  let username = document.getElementById("username").value;
  let password = document.getElementById("password").value;
  let regex = /[a-z][A-Z]/; //regular expression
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
  return true;
}
