let input = "";
let result = "";
let lives = 5;
let score = 0;

/* WAIT UNTIL PAGE IS READY (IMPORTANT FIX) */
window.onload = function() {
  
  document.getElementById("startButton").addEventListener("click", startGame);
  
};

/* 🕹️ START GAME */
function startGame() {
  
  document.getElementById("bootScreen").style.display = "none";
  document.getElementById("bootAnim").classList.remove("hidden");
  
  setTimeout(() => {
    document.getElementById("bootAnim").classList.add("hidden");
    document.getElementById("game").classList.remove("hidden");
  }, 1200);
}

/* 🎮 INPUT */
function press(v) {
  input += v;
  update();
}

/* CLEAR */
function clearAll() {
  input = "";
  result = "";
  update();
}

/* CALC */
function calc() {
  try {
    if (!/^[0-9+\-*/.() ]+$/.test(input)) {
      loseLife();
      result = "ERR";
    } else {
      result = eval(input);
      score++;
      checkWin();
    }
  } catch {
    loseLife();
    result = "ERR";
  }
  update();
}

/* LIFE */
function loseLife() {
  lives--;
  if (lives <= 0) {
    alert("GAME OVER");
    location.reload();
  }
}

/* WIN */
function checkWin() {
  if (score >= 5) {
    document.getElementById("trophy").innerText = "🏆 WIN";
  }
}

/* UPDATE */
function update() {
  document.getElementById("input").innerText = input || "0";
  document.getElementById("result").innerText = result;
  document.getElementById("lives").innerText = lives;
  document.getElementById("score").innerText = score;
}