let cells = document.querySelectorAll(".cell");
let statusText = document.getElementById("status");

let currentPlayer = "X";
let gameActive = true;

let board = ["","","","","","","","",""];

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

cells.forEach(cell => cell.addEventListener("click", cellClick));

function cellClick(){

let index = this.getAttribute("data-index");

if(board[index] != "" || !gameActive){
return;
}

board[index] = currentPlayer;
this.innerText = currentPlayer;

checkWinner();
}

function checkWinner(){

let win = false;

for(let pattern of winPatterns){

let a = board[pattern[0]];
let b = board[pattern[1]];
let c = board[pattern[2]];

if(a == "" || b == "" || c == "") continue;

if(a == b && b == c){
win = true;
break;
}
}

if(win){
statusText.innerText = "Player " + currentPlayer + " Wins!";
gameActive = false;
return;
}

if(!board.includes("")){
statusText.innerText = "Game Draw!";
gameActive = false;
return;
}

currentPlayer = currentPlayer == "X" ? "O" : "X";
statusText.innerText = "Player " + currentPlayer + " Turn";
}

function restartGame(){

board = ["","","","","","","","",""];
cells.forEach(cell => cell.innerText = "");

currentPlayer = "X";
gameActive = true;

statusText.innerText = "Player X Turn";
}