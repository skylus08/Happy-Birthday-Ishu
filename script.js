const pages = document.querySelectorAll(".page");
let current = 0;

function nextPage() {
  pages[current].classList.remove("active");
  pages[current].classList.add("exit");

  current++;

  if (current < pages.length) {
    pages[current].classList.add("active");
  }

  // Remove exit class after animation
  setTimeout(() => {
    if (current > 0) {
      pages[current - 1].classList.remove("exit");
    }
  }, 800);
  
}
function startMusic() {
  const music = document.getElementById("bg-music");
  music.volume = 0.2; // soft background
  music.play();       // starts music after click
  nextPage();         // your page navigation
}
const music = document.getElementById("bg-music");
const musicBtn = document.getElementById("music-btn");

musicBtn.addEventListener("click", () => {
  if (music.paused) {
    music.play();
    musicBtn.textContent = "🎵 Pause Music";
    music.volume = 0.2; // soft background music
  } else {
    music.pause();
    musicBtn.textContent = "🎵 Play Music";
  }
});

