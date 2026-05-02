const form = document.getElementById("registrationForm");
const message = document.getElementById("message");

form.addEventListener("submit", function(event) {
  event.preventDefault(); //stop page reload

  //Get values
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const track = document.getElementById("track").value;
  const terms = document.getElementById("terms").checked;

  let errors = [];

  //Validation
  if (name === "") {
    errors.push("Name is required");
  }

  if (!email.includes("@")) {
    errors.push("Enter a valid email");
  }

  if(phone.length < 10) {
    errors.push("Phone must be at least 10 digits");
  }

  if (track === "") {
    errors.push("Please select a track");
  }

  if (!terms) {
    errors.push("You must agree to the terms");
  }

  //Display result
  if (errors.length > 0) {
    message.style.color = "red";
    message.innerHTML = errors.join("<br>");
  } else {
    message.style.color = "green";
    message.innerHTML = "Registration successful!";
    form.reset();
  }


});