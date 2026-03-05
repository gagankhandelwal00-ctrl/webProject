let userScore=0;
let computerScore=0;
const choices=document.querySelectorAll(".choice");
const msg=document.querySelector("#msg");
const userScorePara=document.querySelector("#user-score");
const computerScorePara=document.querySelector("#computer-score")
const genCompChoice =()=>{
const options=["rock","paper","scissors"];
 const randIndx=Math.floor(Math.random()*3);
 return options[randIndx];
}
 const drawGame=()=>{
    console.log("game was draw.");
    msg.innerText="Game was draw play again!";
    msg.style.backgroundColor="#08131b";
 }
const showWinner=(userWin,userChoice,compChoice)=>{
    if(userWin){
        userScore++;
        userScorePara.innerText=userScore;
        console.log("You win!");
        msg.innerText=`You win! your ${userChoice} beats ${compChoice}`;
        msg.style.backgroundColor="green";
        }
    else{
        computerScore++;
        computerScorePara.innerText=computerScore;
        console.log("you lost");
        msg.innerText=`You lost! ${userChoice} beats your ${compChoice}`;
        msg.style.backgroundColor="red";
    }
}
const playGame=(userChoice)=>{
    console.log("UserChoice=",userChoice);
    const compChoice= genCompChoice();
    console.log("compChoice=",compChoice);
    if(userChoice===compChoice){
        drawGame();
  }
  else{
    let userWin=true;
    if(userChoice==="rock"){
        userWin=compChoice==="paper"?false:true;
    }
  else if(userChoice==="paper"){
    userWin=compChoice==="scissors"?false:true;
  }

  else{
    userWin=compChoice==="rock"?true:false;
  }
  showWinner(userWin,userChoice,compChoice);
}
}
choices.forEach((choice)=>{
    choice.addEventListener("click",()=>{
        const userChoice=choice.getAttribute("id");
        playGame(userChoice);
    })
})