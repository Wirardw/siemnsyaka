const REQUIRED_CLICKS = 33;
const TOTAL_TIME = 4.33; // seconds

const paths = {
  start: "assets/fighter_start.png",
  win: "assets/fighter_win.png",
  lose: "assets/fighter_lose.png",
  effect: "assets/effect.png",
};

let clicks = 0;
let timeLeft = TOTAL_TIME;
let timerId = null;
let gameOver = false;

const timeSpan = document.getElementById("time");
const clicksSpan = document.getElementById("clicks");
const messageEl = document.getElementById("message");
const mainImage = document.getElementById("mainImage");
const effectImage = document.getElementById("effectImage");
const clickTarget = document.getElementById("clickTarget");
const restartBtn = document.getElementById("restartBtn");

function startTimer() {
  if (timerId !== null) return;

  timerId = setInterval(() => {
    timeLeft -= 0.1;
    if (timeLeft < 0) timeLeft = 0;
    timeSpan.textContent = timeLeft.toFixed(1);

    if (timeLeft <= 0) {
      endGame(false);
    }
  }, 100);
}

function endGame(playerWon) {
  if (gameOver) return;
  gameOver = true;

  clearInterval(timerId);
  timerId = null;

  if (playerWon) {
    mainImage.src = paths.win;
    effectImage.style.display = "block";
    messageEl.textContent = "НАКАНЧАВ!";
    messageEl.style.color = "#00e676";
  } else {
    mainImage.src = paths.lose;
    effectImage.style.display = "none";
    messageEl.textContent = "Імпотент";
    messageEl.style.color = "#ff5252";
  }
}

function resetGame() {
  clicks = 0;
  timeLeft = TOTAL_TIME;
  gameOver = false;

  timeSpan.textContent = TOTAL_TIME.toFixed(1);
  clicksSpan.textContent = "0";
  messageEl.textContent = "";
  messageEl.style.color = "#f5f5f5";

  mainImage.src = paths.start;
  effectImage.src = paths.effect;
  effectImage.style.display = "none";

  clearInterval(timerId);
  timerId = null;
}

clickTarget.addEventListener("click", () => {
  if (gameOver) return;

  // Start timer on first click
  if (timerId === null) {
    startTimer();
  }

  clicks += 1;
  clicksSpan.textContent = String(clicks);

  if (clicks >= REQUIRED_CLICKS && timeLeft > 0) {
    endGame(true);
  }
});

restartBtn.addEventListener("click", resetGame);

// Initialize
resetGame();