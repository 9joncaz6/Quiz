
//Utilisation de la valeur "quizScore" stockée dans le navigateur par quiz.js
const score = localStorage.getItem("quizScore");
document.getElementById("score").textContent = score;
