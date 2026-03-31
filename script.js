const options = ["rock", "paper", "scissors"];
const labels = {
  rock: "Bua",
  paper: "Bao",
  scissors: "Keo",
};

const modes = {
  pvc: "pvc",
  pvp: "pvp",
};

let playerScore = 0;
let botScore = 0;
let round = 1;
let isGameOver = false;
let currentMode = modes.pvc;
let pendingFirstChoice = null;

const playerScoreEl = document.getElementById("playerScore");
const botScoreEl = document.getElementById("botScore");
const roundEl = document.getElementById("round");
const playerPickEl = document.getElementById("playerPick");
const botPickEl = document.getElementById("botPick");
const roundResultEl = document.getElementById("roundResult");
const finalResultEl = document.getElementById("finalResult");
const resetBtn = document.getElementById("resetBtn");
const choiceButtons = document.querySelectorAll(".choice");
const modePvcBtn = document.getElementById("modePvc");
const modePvpBtn = document.getElementById("modePvp");
const subtitleEl = document.getElementById("subtitle");
const leftNameEl = document.getElementById("leftName");
const rightNameEl = document.getElementById("rightName");
const leftPickLabelEl = document.getElementById("leftPickLabel");
const rightPickLabelEl = document.getElementById("rightPickLabel");

function leftSideName() {
  return currentMode === modes.pvp ? "Nguoi 1" : "Ban";
}

function rightSideName() {
  return currentMode === modes.pvp ? "Nguoi 2" : "May";
}

function introText() {
  if (currentMode === modes.pvp) {
    return "Che do 2 nguoi: Nguoi 1 chon truoc, roi den Nguoi 2.";
  }

  return "Ban dau voi may. Moi luot chon 1 trong 3 nuoc di.";
}

function roundStartText() {
  if (currentMode === modes.pvp) {
    return `San sang? Vong ${round}: Nguoi 1 hay chon.`;
  }

  return `San sang? Chon nuoc di de bat dau vong ${round}.`;
}

function updateModeUi() {
  modePvcBtn.classList.toggle("active", currentMode === modes.pvc);
  modePvpBtn.classList.toggle("active", currentMode === modes.pvp);
  subtitleEl.textContent = introText();

  leftNameEl.textContent = currentMode === modes.pvp ? "Nguoi 1" : "Nguoi choi";
  rightNameEl.textContent = rightSideName();
  leftPickLabelEl.textContent = `${leftSideName()} chon`;
  rightPickLabelEl.textContent = `${rightSideName()} chon`;
}

function randomChoice() {
  return options[Math.floor(Math.random() * options.length)];
}

function winnerOfRound(player, bot) {
  if (player === bot) return "draw";

  const playerWins =
    (player === "rock" && bot === "scissors") ||
    (player === "paper" && bot === "rock") ||
    (player === "scissors" && bot === "paper");

  return playerWins ? "player" : "bot";
}

function renderScore() {
  playerScoreEl.textContent = String(playerScore);
  botScoreEl.textContent = String(botScore);
  roundEl.textContent = `${Math.min(round, 3)}/3`;
}

function lockChoices(locked) {
  choiceButtons.forEach((btn) => {
    btn.disabled = locked;
  });
}

function finishGame() {
  isGameOver = true;
  lockChoices(true);

  if (playerScore > botScore) {
    finalResultEl.textContent = `${leftSideName()} thang chung cuoc!`;
  } else if (playerScore < botScore) {
    finalResultEl.textContent = `${rightSideName()} thang chung cuoc!`;
  } else {
    finalResultEl.textContent = "Hoa chung cuoc sau 3 vong.";
  }
}

function resolveRound(leftChoice, rightChoice) {
  const result = winnerOfRound(leftChoice, rightChoice);

  playerPickEl.textContent = labels[leftChoice];
  botPickEl.textContent = labels[rightChoice];

  if (result === "player") {
    playerScore += 1;
    roundResultEl.textContent = `Vong ${round}: ${leftSideName()} thang!`;
  } else if (result === "bot") {
    botScore += 1;
    roundResultEl.textContent = `Vong ${round}: ${rightSideName()} thang!`;
  } else {
    roundResultEl.textContent = `Vong ${round}: Hoa.`;
  }

  round += 1;
  renderScore();

  const reachedBestOfThree = playerScore === 2 || botScore === 2;
  const usedAllRounds = round > 3;

  if (reachedBestOfThree || usedAllRounds) {
    finishGame();
    return;
  }

  roundResultEl.textContent = `${roundResultEl.textContent} Vong ${round} tiep tuc.`;

  if (currentMode === modes.pvp) {
    roundResultEl.textContent = `Vong ${round - 1} xong. Vong ${round}: Nguoi 1 hay chon.`;
  }
}

function playRound(playerChoice) {
  if (isGameOver) return;

  if (currentMode === modes.pvc) {
    const botChoice = randomChoice();
    resolveRound(playerChoice, botChoice);
    return;
  }

  if (!pendingFirstChoice) {
    pendingFirstChoice = playerChoice;
    playerPickEl.textContent = "-";
    botPickEl.textContent = "-";
    roundResultEl.textContent = `Vong ${round}: Nguoi 2 hay chon (nuoc di Nguoi 1 dang duoc an).`;
    return;
  }

  const secondChoice = playerChoice;
  const firstChoice = pendingFirstChoice;
  pendingFirstChoice = null;
  resolveRound(firstChoice, secondChoice);
}

function resetGame() {
  playerScore = 0;
  botScore = 0;
  round = 1;
  isGameOver = false;
  pendingFirstChoice = null;

  playerPickEl.textContent = "-";
  botPickEl.textContent = "-";
  roundResultEl.textContent = roundStartText();
  finalResultEl.textContent = "";

  lockChoices(false);
  renderScore();
}

function setMode(nextMode) {
  if (currentMode === nextMode) return;

  currentMode = nextMode;
  updateModeUi();
  resetGame();
}

choiceButtons.forEach((button) => {
  button.addEventListener("click", () => {
    playRound(button.dataset.choice);
  });
});

modePvcBtn.addEventListener("click", () => setMode(modes.pvc));
modePvpBtn.addEventListener("click", () => setMode(modes.pvp));

resetBtn.addEventListener("click", resetGame);

updateModeUi();
roundResultEl.textContent = roundStartText();
renderScore();
