const video = document.getElementById("bgVideo");
const soundBtn = document.getElementById("soundBtn");

soundBtn.addEventListener("click", () => {
    video.muted = false;
    video.volume = 1;
    soundBtn.style.display = "none";
});
