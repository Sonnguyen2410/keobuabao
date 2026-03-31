const options = ["rock", "paper", "scissors"];
const labels = {
  rock: "Bua",
  paper: "Bao",
  scissors: "Keo",
};

let playerScore = 0;
let botScore = 0;
let round = 1;
let isGameOver = false;

const playerScoreEl = document.getElementById("playerScore");
const botScoreEl = document.getElementById("botScore");
const roundEl = document.getElementById("round");
const playerPickEl = document.getElementById("playerPick");
const botPickEl = document.getElementById("botPick");
const roundResultEl = document.getElementById("roundResult");
const finalResultEl = document.getElementById("finalResult");
const resetBtn = document.getElementById("resetBtn");
const choiceButtons = document.querySelectorAll(".choice");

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
    finalResultEl.textContent = "Ban thang chung cuoc!";
  } else if (playerScore < botScore) {
    finalResultEl.textContent = "May thang chung cuoc!";
  } else {
    finalResultEl.textContent = "Hoa chung cuoc sau 3 vong.";
  }
}

function playRound(playerChoice) {
  if (isGameOver) return;

  const botChoice = randomChoice();
  const result = winnerOfRound(playerChoice, botChoice);

  playerPickEl.textContent = labels[playerChoice];
  botPickEl.textContent = labels[botChoice];

  if (result === "player") {
    playerScore += 1;
    roundResultEl.textContent = `Vong ${round}: Ban thang!`;
  } else if (result === "bot") {
    botScore += 1;
    roundResultEl.textContent = `Vong ${round}: May thang!`;
  } else {
    roundResultEl.textContent = `Vong ${round}: Hoa.`;
  }

  round += 1;
  renderScore();

  const reachedBestOfThree = playerScore === 2 || botScore === 2;
  const usedAllRounds = round > 3;

  if (reachedBestOfThree || usedAllRounds) {
    finishGame();
  }
}

choiceButtons.forEach((button) => {
  button.addEventListener("click", () => {
    playRound(button.dataset.choice);
  });
});

resetBtn.addEventListener("click", () => {
  playerScore = 0;
  botScore = 0;
  round = 1;
  isGameOver = false;

  playerPickEl.textContent = "-";
  botPickEl.textContent = "-";
  roundResultEl.textContent = "San sang? Chon nuoc di de bat dau vong 1.";
  finalResultEl.textContent = "";

  lockChoices(false);
  renderScore();
});

renderScore();
