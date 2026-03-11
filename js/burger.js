const btn = document.querySelector(".button__burger");
const list = document.querySelector(".navigation__list");
const nav = document.querySelector(".navigation");
const iconMenu = document.querySelector(" .iconMenu");
function addMenu() {
  if (list.classList.contains("active")) {
    list.classList.remove("active");
    iconMenu.src = "img/burger.png";
    // nav.style.height = "auto";
    // header.style.slignItems = "center";
    // btn.classList.remove("rotate");
  } else {
    list.classList.add("active");
    iconMenu.src = "img/burger__close.png";
    // nav.style.height = "100vh";
    // header.style.slignItems = "flex-start";
    // btn.classList.add("rotate");
  }
}
btn.addEventListener("click", addMenu);
