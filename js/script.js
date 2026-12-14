function showPassword(id) {
  const input = document.getElementById(id);
  const button = input.nextElementSibling;
  input.type = input.type === "password" ? "text" : "password";
  button.classList.toggle("crossed", input.type === "text");
}