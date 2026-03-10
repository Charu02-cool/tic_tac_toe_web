let board = ["","","","","","","","",""];
let currentPlayer = "X";
let gameActive = true;

let status = document.getElementById("status");

const winPatterns = [
[0,1,2],
[3,4,5],
[6,7,8],
[0,3,6],
[1,4,7],
[2,5,8],
[0,4,8],
[2,4,6]
];

function play(cell,index){

if(board[index] !== "" || !gameActive){
return;
}

board[index] = currentPlayer;
cell.innerHTML = currentPlayer;

checkWinner();

if(gameActive){
currentPlayer = currentPlayer === "X" ? "O" : "X";
status.innerHTML = "Player " + currentPlayer + " Turn";
}

}

function checkWinner(){

for(let pattern of winPatterns){

let a = board[pattern[0]];
let b = board[pattern[1]];
let c = board[pattern[2]];

if(a !== "" && a === b && b === c){

let loser = a === "X" ? "O" : "X";

status.innerHTML = " Player " + a + " Wins! |  Player " + loser + " Loses!";
gameActive = false;
return;

}

}

if(!board.includes("")){
status.innerHTML = " Game Draw! Nobody Wins.";
gameActive = false;
}

}

function restartGame(){

board = ["","","","","","","","",""];
currentPlayer = "X";
gameActive = true;

document.querySelectorAll(".cell").forEach(cell => cell.innerHTML = "");

status.innerHTML = "Player X Turn";

}