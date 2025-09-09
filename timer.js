let seconds = 0;
let timer = null;
let sadom = 0;
function pad(num) {
  return num < 10 ? '0' + num : num;
}

function updateDisplay() {
  let hrs = Math.floor(seconds / 3600);
  let mins = Math.floor((seconds % 3600) / 60);
  let secs = seconds % 60;


  document.getElementById("display").textContent =
    pad(hrs) + ":" + pad(mins) + ":" + pad(secs)+":"+(sadom);
}

function startTimer() {
  if (timer !== null) return;
  timer = setInterval(() => {
    sadom+=1;
    if (sadom > 9) {
      sadom = 0;
      seconds++;
    }
    updateDisplay();
  }, 100);
}

function stopTimer() {
  clearInterval(timer);
  timer = null;
}

function resetTimer() {
  stopTimer();
  seconds = 0;
  sadom = 0;
  updateDisplay();
}

// صبر کن تا کل صفحه لود بشه، بعد دکمه‌ها رو وصل کن
window.addEventListener('DOMContentLoaded', () => {
  document.getElementById("startBtn").addEventListener("click", startTimer);
  document.getElementById("stopBtn").addEventListener("click", stopTimer);
  document.getElementById("resetBtn").addEventListener("click", resetTimer);
});
