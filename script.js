"use strict";
/*
console.log(document.querySelector(".message").textContent);
console.log(
  (document.querySelector(".message").textContent = "Correct Number!!"),
);

document.querySelector(".number").textContent = 12;
document.querySelector(".score").textContent = 20;

document.querySelector(".guess").value = 23;
console.log(document.querySelector(".guess").value);
*/

let secretNumber = Math.trunc(Math.random() * 20) + 1;
let score = 20;
let highscore = 0;

const displayMessage = (message) => {
  document.querySelector(".message").textContent = message;
};

// Check Event Function
document.querySelector(".check").addEventListener("click", function () {
  const guess = Number(document.querySelector(".guess").value);

  //   If the input is empty
  if (!guess) {
    displayMessage("No Number");
  }

  //   If the Secret Number is equal to Guess Number
  else if (guess === secretNumber) {
    document.querySelector(".number").textContent = secretNumber;
    displayMessage("Correct Number!!");
    document.querySelector("body").style.backgroundColor = "#60b347";
    document.querySelector(".number").style.width = "30rem";

    // Highscore is set
    if (score > highscore) {
      highscore = score;
      document.querySelector(".highscore").textContent = highscore;
    }
  }

  // Check Guess & Secret Number Conditions in Improved way
  else if (guess !== secretNumber) {
    if (score > 0) {
      displayMessage(
        guess > secretNumber ? "Too High Number" : "Too Low Number",
      );
      score--;
      document.querySelector(".score").textContent = score;
    } else {
      displayMessage("You lost the game");
      document.querySelector(".score").textContent = 0;
    }
  }

  //   If Guess Number is Greater than Secret Number
  // else if (guess > secretNumber) {
  //   if (score > 0) {
  //     document.querySelector(".message").textContent = "Too High Number";
  //     score--;
  //     document.querySelector(".score").textContent = score;
  //   } else {
  //     document.querySelector(".message").textContent = "You lost the game";
  //     document.querySelector(".score").textContent = 0;
  //   }
  // }

  //   If Guess Number is Smaller than Secret Number
  // else if (guess < secretNumber) {
  //   if (score > 0) {
  //     document.querySelector(".message").textContent = "Too Low Number";
  //     score--;
  //     document.querySelector(".score").textContent = score;
  //   } else {
  //     document.querySelector(".message").textContent = "You lost the game";
  //     document.querySelector(".score").textContent = 0;
  //   }
  // }
});

// Reset Event Function - When Again button is clicked everything is reset.
document.querySelector(".again").addEventListener("click", function () {
  score = 20;
  secretNumber = Math.trunc(Math.random() * 20) + 1;

  displayMessage("Start Guessing...");
  document.querySelector(".score").textContent = score;
  document.querySelector(".number").textContent = "?";
  document.querySelector(".guess").value = "";
  document.querySelector("body").style.backgroundColor = "#222";
  document.querySelector(".number").style.width = "15rem";
});
