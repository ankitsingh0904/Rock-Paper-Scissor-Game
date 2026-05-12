const image1 = document.querySelector(".img1");
const image2 = document.querySelector(".img2");
let score1 = 0;
let score2 = 0;
let game = true;
image1.classList.add("hidden");
image2.classList.add("hidden");
document.querySelector(".score-user").textContent = 0;
document.querySelector(".score-computer").textContent = 0;

document.querySelector(".guess").addEventListener("click", function () {
  if (game) {
    image1.classList.remove("hidden");
    image2.classList.remove("hidden");
    let guess1 = Math.trunc(Math.random() * 3) + 1;
    let guess2 = Math.trunc(Math.random() * 3) + 1;
    image1.src = `${guess1}.png`;
    image2.src = `${guess2}.png`;
    console.log(guess1);
    console.log(guess2);
    if (
      (guess1 === 1 && guess2 === 2) ||
      (guess1 === 2 && guess2 === 3) ||
      (guess1 === 3 && guess2 === 1)
    ) {
      score1 = score1 + 1;
      document.querySelector(".score-user").textContent = score1;
    } else if (
      (guess2 === 1 && guess1 === 2) ||
      (guess2 === 2 && guess1 === 3) ||
      (guess2 === 3 && guess1 === 1)
    ) {
      score2 = score2 + 1;
      document.querySelector(".score-computer").textContent = score2;
    }
  }

  if (score1 === 10) {
    document.querySelector(".winner").textContent = "User is the winner";
    game = false;
  } else if (score2 === 10) {
    document.querySelector(".winner").textContent = "Computer is the winner";
    game = false;
  }
});

document.querySelector(".reset").addEventListener("click", function () {
  game = true;
  score1 = 0;
  score2 = 0;
  document.querySelector(".score-user").textContent = score1;
  document.querySelector(".score-computer").textContent = score2;
  document.querySelector(".winner").textContent = "";
  image1.classList.add("hidden");
  image2.classList.add("hidden");
});
