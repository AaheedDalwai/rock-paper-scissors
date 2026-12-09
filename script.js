function getComputerChoice() {
    r = Math.random();
    if (r<1/3) return 'rock';
    else if (r<2/3) return 'paper';
    else return 'scissors';
}


function getHumanChoice() {
    choice = prompt("Enter choice: ");
    return choice;
}

function playGame() {
    
    var humanScore = 0, computerScore = 0;

    
    function playRound(humanChoice, computerChoice) {

        humanChoice = humanChoice.toLowerCase();

        if (humanChoice == computerChoice) console.log(`It's a draw! Both chose ${computerChoice}`);

        else if (humanChoice == 'rock' && computerChoice == 'paper'
            || humanChoice == 'paper' && computerChoice == 'scissors'
            || humanChoice == 'scissors' && computerChoice == 'rock'){
            console.log(`You lose! ${computerChoice} beats ${humanChoice}`);
            computerScore++;
        }

        else {
            console.log(`You win! ${humanChoice} beats ${computerChoice}`);
            humanScore++;
        }
    }

    humanSelection = getHumanChoice();
    computerSelection = getComputerChoice();
    playRound(humanSelection, computerSelection);

    humanSelection = getHumanChoice();
    computerSelection = getComputerChoice();
    playRound(humanSelection, computerSelection);

    humanSelection = getHumanChoice();
    computerSelection = getComputerChoice();
    playRound(humanSelection, computerSelection);

    humanSelection = getHumanChoice();
    computerSelection = getComputerChoice();
    playRound(humanSelection, computerSelection);

    humanSelection = getHumanChoice();
    computerSelection = getComputerChoice();
    playRound(humanSelection, computerSelection);

    if (humanScore > computerScore) console.log("You win the game! The score is " + humanScore + ":" + computerScore);
    else if (humanScore < computerScore) console.log("You lose the game! The score is " + humanScore + ":" + computerScore);
    else console.log("The game is a draw! The score is " + humanScore + ":" + computerScore);
}

playGame();