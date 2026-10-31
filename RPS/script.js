
const rock = document.getElementById("rock");
const paper = document.getElementById("paper");
const scissors = document.getElementById("scissors");
const comp = document.getElementById("computer");
const ans = document.getElementById("ans");

const arr = ["Rock", "Paper", "Scissors"];

rock.addEventListener("click", () => {
  const user = "Rock";
  const cpu = arr[Math.floor(Math.random() *arr.length)];
  comp.innnerText = "Computer:" + cpu;
  
  if (user === cpu) {
    ans.innertext = "Draw!";
  } else if (cpu === "Scissors") {
    ans.innerText = "You win!";
  } else {
    ans.innerText = "Computer Wins!";
  }
}); 

paper.addEventListener("click", () => {
  const user = "Paper";
  const cpu = arr[Math.floor(Math.random() *arr.length)];
  comp.innerText = "Computer: " + cpu;

  if (user === cpu) {
    ans.innerText = "Draw!";
  } else if (cpu === "Rock") {
    ans.innerText = "You Win!";
  } else {
    ans.innerText = "Computer Wins!";
  }
});

scissors.addEventListener("click", () => {
  const user = "Scissors";
  const cpu = arr[Math.floor(Math.random() * arr.length)];

  comp.innerText = "Computer: " + cpu;

  if (user === cpu) {
    ans.innerText = "Draw!";
  } else if (cpu === "Paper") {

    ans.innerText = "You Win!";
  } else {
    ans.innerText = "Computer Wins!";
  }
});
