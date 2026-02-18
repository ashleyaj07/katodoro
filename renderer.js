let time = 25 * 60;
let interval = null;

const timerDisplay = document.getElementById("timer");
const startBtn = document.getElementById("startBtn");
const resetBtn = document.getElementById("resetBtn");

function updateDisplay() {
  const minutes = Math.floor(time / 60);
  const seconds = time % 60;
  timerDisplay.textContent =
    `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
}

startBtn.addEventListener("click", () => {
  if (interval) return;

  interval = setInterval(() => {
    if (time > 0) {
      time--;
      updateDisplay();
    } else {
      clearInterval(interval);
      interval = null;
      alert("Session Complete!");
    }
  }, 1000);
});

resetBtn.addEventListener("click", () => {
  clearInterval(interval);
  interval = null;
  time = 25 * 60;
  updateDisplay();
});

updateDisplay();
