let number = Math.floor(Math.random() * 100) + 1;
let attempts = 0;

const input = document.getElementById("guessInput");
const button = document.getElementById("guessButton");
const message = document.getElementById("message");
const attemptsDisplay = document.getElementById("attempts");
const restartButton = document.getElementById("restartButton");

const card = document.querySelector(".game-card");
const title = document.querySelector("h1");
const subtitle = document.querySelector(".subtitle");

function makeGuess() {

    let guess = Number(input.value);

    if (guess < 1 || guess > 100 || input.value === "") {
        message.textContent = "Enter a number between 1 and 100!";
        return;
    }

    attempts++;

    attemptsDisplay.textContent = "Attempts: " + attempts;

    message.classList.remove(
        "message-high",
        "message-low",
        "message-win",
        "victory-animation"
    );

    if (guess > number) {
        message.textContent = "Too high! Try lower.";
        message.classList.add("message-high");

        input.value = "";
        input.focus();

    } else if (guess < number) {
        message.textContent = "Too low! Try higher.";
        message.classList.add("message-low");

        input.value = "";
        input.focus();

    } else {
        title.textContent = "🎉 You did it!";
        subtitle.textContent = "You found the secret number!";

        message.textContent = "Solved in " + attempts + " attempts!";

        message.classList.add("message-win", "victory-animation");

        card.classList.add("victory-screen");

        button.disabled = true;
        input.style.display = "none";
        button.style.display = "none";
    }

}

button.addEventListener("click", makeGuess);

input.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        makeGuess();
    }
});

restartButton.addEventListener("click", function() {

    number = Math.floor(Math.random() * 100) + 1;

    attempts = 0;

    attemptsDisplay.textContent = "Attempts: 0";
    message.textContent = "Good luck!";

    title.textContent = "🎯 Number Guesser";
    subtitle.textContent = "I'm thinking of a number between 1 and 100.";

    message.classList.remove(
        "message-high",
        "message-low",
        "message-win",
        "victory-animation"
    );

    card.classList.remove("victory-screen");

    input.value = "";
    input.style.display = "block";
    button.style.display = "block";
    button.disabled = false;

    input.focus();

});
