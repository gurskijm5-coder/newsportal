const overlay = document.querySelector("#overlay");
const btn = document.querySelector(".button__over");
const btnClose = document.querySelector(".button__close");
const body = document.querySelector("body");

function acceptCookies() {
  document.cookie =
    "acceptedCookies=yes; max-age=" + 30 * 24 * 60 * 60 + "; path=/";
  overlay.style.display = "none";
  body.style.overflow = "auto";
}

if (document.cookie.indexOf("acceptedCookies=yes") !== -1) {
  document.getElementById("overlay").style.display = "none";
  body.style.overflow = "none";
} else {
  body.style.overflow = "hidden";
}

btn.addEventListener("click", acceptCookies);
btnClose.addEventListener("click", close);

function close() {
  window.location.href = "https://google.com";
}
