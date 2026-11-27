const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

menuButton.addEventListener("click", () => {
  nav.classList.toggle("open");
});

document.querySelectorAll(".nav a").forEach((link) => {
  link.addEventListener("click", () => nav.classList.remove("open"));
});

const form = document.querySelector(".subscribe-form");
const message = document.querySelector(".form-message");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const email = document.querySelector("#email").value.trim();
  message.textContent = `Спасибо! Адрес ${email} добавлен в демо-форму.`;
  form.reset();
});