const shareBtn = document.querySelector("#shareBtn");
const shareData = {
  title: document.title,
  url: window.location.href,
};
shareBtn.addEventListener("click", function () {
  if (navigator.share) {
    navigator.share(shareData);
  } else {
    alert("Не підтримується");
  }
});
