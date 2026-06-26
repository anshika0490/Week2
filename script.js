function toggleMenu() {
  const nav = document.getElementById("navLinks");
  nav.classList.toggle("active");
}

function validateForm() {
  let name = document.getElementById("name").value.trim();
  let email = document.getElementById("email").value.trim();
  let message = document.getElementById("message").value.trim();
  let error = document.getElementById("error");

  if (name === "" || email === "" || message === "") {
    error.innerText = "Please fill all fields.";
    return false;
  }

  if (!email.includes("@") || !email.includes(".")) {
    error.innerText = "Please enter a valid email.";
    return false;
  }

  error.style.color = "green";
  error.innerText = "Message sent successfully!";
  return false;
}