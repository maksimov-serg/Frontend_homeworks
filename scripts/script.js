const hamburgerBtn = document.getElementById("hamburgerBtn");
const menu = document.getElementById("menu") || document.querySelector(".menu");
const menuClose = document.getElementById("menuClose");

hamburgerBtn.addEventListener("click", () => {
  menu.classList.add("is-open");
});

menuClose.addEventListener("click", () => {
  menu.classList.remove("is-open");
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") menu.classList.remove("is-open");
});
