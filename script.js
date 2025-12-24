let box = document.getElementById("box");
let scoreText = document.getElementById("score");
let score = 0;

function moveBox() {
  let x = Math.floor(Math.random() * 350);
  let y = Math.floor(Math.random() * 350);

  box.style.left = x + "px";
  box.style.top = y + "px";
}

box.addEventListener("click", function () {
  score++;
  scoreText.innerText = score;
  moveBox();
});

moveBox();
