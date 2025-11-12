let userScore = 0;
let cmpScore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");
const userScorePara = document.querySelector("#user-score");
const cmpScorePara = document.querySelector("#cmp-score");

const genCmpChoice = () => {
const options = ["Rock", "Paper", "scissors"];
 const randId = Math.floor(Math.random()*3);
 return options[randId];
};

const drawGame = () => {
    msg.innerText = "Game was Draw. Play again.";
    msg.style.backgroundColor = "#081b31";
};

const showWinner = (userWin, userChoice, cmpChoice) => {
   if (userWin) {
    userScore++;
    userScorePara.innerText = userScore;
    msg.innerText = `You Win! Your ${userChoice} beats ${cmpChoice}`;
    msg.style.backgroundColor = "green";
   } else {
    cmpScore++;
    cmpScorePara.innerText = cmpScore;
    msg.innerText = `You Lose! ${cmpChoice} beats your ${userChoice}`;
    msg.style.backgroundColor = "red";
   }
};

const playGame = (userChoice) => {
//Generate cmp choice 
const cmpChoice = genCmpChoice();

if(userChoice === cmpChoice) {
    //Draw macth 
    drawGame();
} else {
    let userWin = true;
    if (userChoice === "Rock") {
        userWin = cmpChoice === "Paper" ? false : true;
    }
    else if(userChoice === "Paper"){
       userWin = cmpChoice === "scissors" ? false : true;
    } else {
        userWin = cmpChoice === "Rock" ? false : true;
    }
    showWinner(userWin, userChoice, cmpChoice);

}
};

choices.forEach((choice) => {
    choice.addEventListener ("click", () => {
        const userChoice = choice.getAttribute("id");
        
        playGame(userChoice);
    });
});