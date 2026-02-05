// ===== ELEMENTS =====
const startCard = document.querySelector("#download-start");
const progressCard = document.querySelector("#download-process");
const completeCard = document.querySelector("#download-complete");

const startBtn = document.querySelector(".start-btn");
const pauseBtn = document.querySelector("#pause-btn");
const cancelBtn = document.querySelector("#cancel-btn");

const progressBar = document.querySelector("#progressBar");
const progressText = document.querySelector("#progressText");
const speedText = document.querySelector("#speedText");

// ===== STATE =====
let progress = 0;
let intervalId = null;
let isPaused = false;

// ===== FUNCTIONS =====
function show(card) {
  startCard.classList.add("hidden");
  progressCard.classList.add("hidden");
  completeCard.classList.add("hidden");
  card.classList.remove("hidden");
}

function startDownload() {
  progress = 0;
  isPaused = false;

  progressBar.style.width = "0%";
  progressText.textContent = "0%";
  speedText.textContent = "0 KB/s";
  pauseBtn.textContent = "Pause";

  show(progressCard);
  startInterval();
}

function startInterval() {
  intervalId = setInterval(() => {
    if (progress >= 100) {
      completeDownload();
      return;
    }

    progress++;

    const speed =
      Math.floor(Math.random() * 900 + 100) +
      Math.floor(Math.random() * 10) / 10;

    progressBar.style.width = progress + "%";
    progressText.textContent = progress + "%";
    speedText.textContent = speed + " KB/s";
  }, 100);
}

function togglePause() {
  if (isPaused) {
    isPaused = false;
    pauseBtn.textContent = "Pause";
    startInterval();
  } else {
    clearInterval(intervalId);
    intervalId = null;
    isPaused = true;
    pauseBtn.textContent = "Resume";
    speedText.textContent = "Paused";
  }
}

function cancelDownload() {
  clearInterval(intervalId);
  intervalId = null;
  show(startCard);
}

function completeDownload() {
  clearInterval(intervalId);
  intervalId = null;
  show(completeCard);
}

// ===== EVENTS =====
startBtn.addEventListener("click", startDownload);
pauseBtn.addEventListener("click", togglePause);
cancelBtn.addEventListener("click", cancelDownload);
