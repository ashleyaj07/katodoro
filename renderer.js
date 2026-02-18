

const startBtn = document.getElementById("startBtn");
const twentyMin = document.getElementById("twentyMin");
const thirtyMin = document.getElementById("thirtyMin");
const fortyFiveMin = document.getElementById("fortyFiveMin");
const sixtyMin = document.getElementById("sixtyMin");



startBtn.addEventListener('click', () => {
  window.electronAPI.navigate('menu.html');
});


let time = 25 * 60; // default
    const timerDisplay = document.getElementById('timerDisplay');

    function updateDisplay() {
      const minutes = Math.floor(time / 60);
      const seconds = time % 60;
      timerDisplay.textContent = `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
    }

document.getElementById('twentyMin').addEventListener('click', () => { time = 20 * 60; updateDisplay(); });
    document.getElementById('thirtyMin').addEventListener('click', () => { time = 30 * 60; updateDisplay(); });
    document.getElementById('fortyFiveMin').addEventListener('click', () => { time = 45 * 60; updateDisplay(); });
    document.getElementById('sixtyMin').addEventListener('click', () => { time = 60 * 60; updateDisplay(); });

    updateDisplay();
