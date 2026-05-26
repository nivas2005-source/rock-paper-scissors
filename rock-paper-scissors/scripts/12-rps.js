let score = JSON.parse(localStorage.getItem('score'))
  || {
  wins: 0, loses: 0, ties: 0
};
updateScoreElement()
/*if(!score)
  {
  score={wins:0,loses:0,ties:0} above step used with default operator
  };*/

let isAutoPlaying = false   //to check if auto play is on or off
let intervalID;

//const autoPlay=()=>{}

function autoPlay() {
  if (!isAutoPlaying) {    //in this if condition tells that if auto play is off then only we can start auto play
    intervalID = setInterval(() => { //setInterval is a function which takes two parameters first is a function and second is time in milliseconds and intervalid is a variable which stores the id of the interval which is created by setInterval function
      const playerMove = pickcomputerMove(); 
      playGame(playerMove); 
    }, 1000);
    isAutoPlaying = true;
  }
  else {
    clearInterval(intervalID);
    isAutoPlaying = false
  }
}
//to replace onclick attribute for button
document.querySelector('.js-rock-button')
  .addEventListener('click', () => {
    playGame('rock');
  });
document.querySelector('.js-paper-button')
  .addEventListener('click', () => {
    playGame('paper');
  });
document.querySelector('.js-scissors-button')
  .addEventListener('click', () => {
    playGame('scissors');
  });
// to use r, p, s buttons to play game
document.body.addEventListener('keydown', (event) => {
  if (event.key === 'r') {
    playGame('rock')
  }
  else if (event.key === 'p') {
    playGame('paper')
  }
  else if (event.key === 's') {
    playGame('scissors')
  }
})

function playGame(playerMove) {
  const computerMove = pickcomputerMove();
  let result = '';
  if (playerMove === 'scissors') {
    if (computerMove === 'rock') {
      result = 'You loose.';
    }
    else if (computerMove === 'paper') {
      result = 'You win.';
    }
    else if (computerMove === 'scissors') {
      result = 'Tie.';
    }
  }

  else if (playerMove === 'paper') {
    if (computerMove === 'rock') {
      result = 'You win.';
    }
    else if (computerMove === 'paper') {
      result = 'Tie.';
    }
    else if (computerMove === 'scissors') {
      result = 'You loose.';
    }
  }

  else if (playerMove === 'rock') {
    if (computerMove === 'rock') {
      result = 'Tie.';
    }
    else if (computerMove === 'paper') {
      result = 'You loose.';
    }
    else if (computerMove === 'scissors') {
      result = 'You win.';
    }
  }

  if (result === 'You win.') {
    score.wins += 1;
  }
  else if (result === 'You loose.') {
    score.loses += 1;
  }
  else if (result === 'Tie.') {
    score.ties += 1;
  }

  localStorage.setItem('score', JSON.stringify(score));

  updateScoreElement();

  document.querySelector('.js-result').innerHTML
    = result;

  document.querySelector('.js-moves').innerHTML
    = `You 
<img class="move-icon" src="images/${playerMove}-emoji.png">
<img class="move-icon" src="images/${computerMove}-emoji.png">
Computer`;
}
function updateScoreElement() {
  document.querySelector('.js-score').innerHTML
    = `wins: ${score.wins}, loses: ${score.loses}, ties: ${score.ties}`;
}
function pickcomputerMove() {
  const randomNumber = Math.random();
  let computerMove = '';
  if (randomNumber >= 0 && randomNumber < 1 / 3) {
    computerMove = 'rock';
  }
  else if (randomNumber >= 1 / 3 && randomNumber < 2 / 3) {
    computerMove = 'paper';
  }
  else if (randomNumber >= 2 / 3 && randomNumber < 1) {
    computerMove = 'scissors';
  }
  return computerMove;
}