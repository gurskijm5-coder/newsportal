const heart = document.querySelector(".heart");
const likeNumbers = document.querySelector(".likes-number");
heart.addEventListener("click", function () {
  heart.classList.toggle("added");
  let currentLikes = Number(likeNumbers.textContent);
    if (heart.classList.contains("added")) {
    likeNumbers.textContent = currentLikes + 1;
  } else {
    likeNumbers.textContent = currentLikes - 1;
  }
});
