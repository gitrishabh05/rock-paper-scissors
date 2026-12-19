function getComputerChoice(){
    const randomNumber = Math.random();

    if(randomNumber < 1/3){
        return "rock";
    }
    else if(randomNumber < 2/3){
        return "paper";
    }
    else{
        return "scissors";
    }
}
// console.log(getComputerChoice());

function getHumanChoice(){
    const choice = prompt("Enter rock, paper or scissors")
    return choice;
}
// console.log(getHumanChoice());

function playGame(){
    let humanScore = 0;
    let computerScore = 0;

    function playRound(humanChoice, computerChoice){
        humanChoice = humanChoice.toLowerCase();

        if(humanChoice == computerChoice){
            console.log("It's a tie. You both chose " + humanChoice);
        }
        else if(
            (humanChoice == "rock" && computerChoice == "scissors") ||
            (humanChoice == "paper" && computerChoice == "rock") ||
            (humanChoice == "scissors" && computerChoice == "paper")
        ){
            humanScore++;
            console.log("You win! " + humanChoice + " beats " + computerChoice);
        }
        else{
            computerScore++;
            console.log("You lose! " + computerChoice + " beats " + humanChoice);
        }
    }

    playRound(getHumanChoice(), getComputerChoice());
    playRound(getHumanChoice(), getComputerChoice());
    playRound(getHumanChoice(), getComputerChoice());
    playRound(getHumanChoice(), getComputerChoice());
    playRound(getHumanChoice(), getComputerChoice());

    console.log("Final Scores: You - " + humanScore + "Computer - " + computerScore);

    if(humanScore > computerScore){
        console.log("You won!");
    }
    else if(computerScore > humanScore){
        console.log("You lost!");
    }
    else{
        console.log("It's a tie!");
    }
}

playGame();