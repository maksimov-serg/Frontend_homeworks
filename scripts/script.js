const hamburgerBtn = document.getElementById("hamburgerBtn");
const menu = document.getElementById("menu");
const menuClose = document.getElementById("menuClose");
const overlay = document.getElementById("overlay");

function openMenu() {
  menu.classList.add("is-open");
  overlay.classList.add("is-active");
}

function closeMenu() {
  menu.classList.remove("is-open");
  overlay.classList.remove("is-active");
}

hamburgerBtn.addEventListener("click", openMenu);
menuClose.addEventListener("click", closeMenu);
overlay.addEventListener("click", closeMenu);
