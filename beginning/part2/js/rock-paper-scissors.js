
let userChoice = prompt("Choose rock, paper, or scissors:");
if (userChoice) {
  userChoice = userChoice.trim().toLowerCase();
} else {
  alert("Game cancelled.");
  throw new Error("Game cancelled by user.");
}
let randomNum = Math.floor(Math.random() * 3);
let computerChoice;

if (randomNum === 0) {
  computerChoice = "rock";
} else if (randomNum === 1) {
  computerChoice = "paper";
} else {
  computerChoice = "scissors";
}

console.log(`You chose: ${userChoice}`);
console.log(`Computer chose: ${computerChoice}`);

if (userChoice === computerChoice) {
  alert(`It's a tie! You both chose ${userChoice}.`);
} else if (userChoice === "rock") {
  if (computerChoice === "scissors") alert("Rock destroys scissors. You win!");
  else alert("Paper covers rock. Computer wins!");
} else if (userChoice === "paper") {
  if (computerChoice === "rock") alert("Paper covers rock. You win!");
  else alert("Scissors cut paper. Computer wins!");
} else if (userChoice === "scissors") {
  if (computerChoice === "paper") alert("Scissors cut paper. You win!");
  else alert("Rock destroys scissors. Computer wins!");
} else {
  alert("Invalid choice! Please reload and enter rock, paper, or scissors.");
}
