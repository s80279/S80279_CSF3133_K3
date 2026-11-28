// Game state variables
let gameStarted = false;
let wins = 0;
let losses = 0;
let draws = 0;
let results = [];

// Start the game and validate player name
function startGame() {

let name = document.getElementById("playerName").value.trim();

if (name === "") {
alert("Please enter your name.");
return;
}
gameStarted = true;
document.getElementById("welcomeMsg").innerHTML = "Welcome, " + name + "!";
document.getElementById("startTime").innerHTML = "Started on: " + new Date();

}

// Pick random choice for computer
function getComputerChoice() {

let choices = ["rock", "paper", "scissors"];
let index = Math.floor(Math.random() * 3);
return choices[index];

}

// Play one round and update UI, score, and history
function playRound(playerChoice) {

if (!gameStarted) {
alert("Click Start Game first.");
return;
}

let computerChoice = getComputerChoice();
document.getElementById("playerImg").src = playerChoice + ".png";
document.getElementById("computerImg").src = computerChoice + ".png";

let outcome = "";    
if (playerChoice === computerChoice) {    

outcome = "Draw";
draws++;
document.getElementById("draws").innerHTML = draws;
document.getElementById("result").style.color = "grey";
} else if (
(playerChoice === "rock" && computerChoice === "scissors") ||
(playerChoice === "scissors" && computerChoice === "paper") ||
(playerChoice === "paper" && computerChoice === "rock")) 
{
outcome = "Win";
wins++;
document.getElementById("wins").innerHTML = wins;
document.getElementById("result").style.color = "green";
} else {
outcome = "Lose";
losses++;
document.getElementById("losses").innerHTML = losses;
document.getElementById("result").style.color = "red";
}        

document.getElementById("result").innerHTML = "Result: " + outcome;
results.push(outcome);

let roundNum = results.length;
document.getElementById("historyBody").innerHTML +=
"<tr><td>" + roundNum + "</td><td>" + playerChoice + "</td><td>" + computerChoice + "</td><td>" + outcome + "</td></tr>";
}

// Calculate total rounds and rounded win percentage
function showSummary() {

let winCount = 0;
for (let i = 0; i < results.length; i++) {
if (results[i] === "Win") {
winCount++;
}
}

let totalRounds = results.length;
let percentage = totalRounds > 0 ? Math.round((winCount / totalRounds) * 100) : 0;
document.getElementById("summary").innerHTML =
"You played " + totalRounds + " rounds and won " + percentage + "%";
}


// Reset scores, history, and result text
function resetGame() {

wins = 0;
losses = 0;
draws = 0;
results = [];

document.getElementById("wins").innerHTML = 0;
document.getElementById("losses").innerHTML = 0;
document.getElementById("draws").innerHTML = 0;
document.getElementById("historyBody").innerHTML = "";
document.getElementById("result").innerHTML = "";
document.getElementById("summary").innerHTML = "";
}