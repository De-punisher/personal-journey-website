function validateForm() {
  let email = document.getElementById("email").value;
  if (email === "") {
    alert("click to enter email");
    return false;
  }
  alert("Message sent successfully!");
  return true;
}
