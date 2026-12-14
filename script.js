function getComputerChoice() {
    let r = Math.random();
    if (r<1/3) return 'rock';
    else if (r<2/3) return 'paper';
    else return 'scissors';
}


function getHumanChoice() {
    let choice = prompt("Enter choice: ");
    return choice;
}

function playGame() {
    
    let humanScore = 0, computerScore = 0;


    function playRound(humanChoice, computerChoice) {

        humanChoice = humanChoice.toLowerCase();

        if (humanChoice === computerChoice) div.textContent = `It's a draw! Both chose ${computerChoice}.`;

        else if (humanChoice === 'rock' && computerChoice === 'paper'
            || humanChoice === 'paper' && computerChoice === 'scissors'
            || humanChoice === 'scissors' && computerChoice === 'rock'){
            div.textContent = `You lose! ${computerChoice} beats ${humanChoice}.`;
            computerScore++;
        }

        else {
            div2.textContent = `You win! ${humanChoice} beats ${computerChoice}.`;
            humanScore++;
        }
        div2.textContent = "The score is: You - " + humanScore + ", Computer - " + computerScore;

        if (humanScore === 5 || computerScore === 5) {
            div3.textContent = "Game over! The final score is: You - " + humanScore + ", Computer - " + computerScore;
            humanScore = 0, computerScore = 0;
        }
        else {
            div3.textContent = "";
        }
    }


    const bodyRef = document.querySelector("body");

    const rockbtn = document.createElement("button");
    const paperbtn = document.createElement("button");
    const scissorsbtn = document.createElement("button");

    rockbtn.textContent = "Rock";
    paperbtn.textContent = "Paper";
    scissorsbtn.textContent = "Scissors";

    bodyRef.appendChild(rockbtn);
    bodyRef.appendChild(paperbtn);
    bodyRef.appendChild(scissorsbtn);

    const div = document.createElement("div");
    bodyRef.appendChild(div);

    const div2 = document.createElement("div");
    const div3 = document.createElement("div");

    bodyRef.appendChild(div2);
    bodyRef.appendChild(div3);


    rockbtn.addEventListener("click", () => playRound("rock", getComputerChoice()));
    paperbtn.addEventListener("click", () => playRound("paper", getComputerChoice()));
    scissorsbtn.addEventListener("click", () => playRound("scissors", getComputerChoice()));

}

playGame();