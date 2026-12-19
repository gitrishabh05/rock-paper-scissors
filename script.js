let humanScore = 0;
let computerScore = 0;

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
const humanSelection = getHumanChoice();
const computerSelection = getComputerChoice();

playRound(humanSelection, computerSelection);