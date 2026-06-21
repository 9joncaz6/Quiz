let questions = [];
let index = 0;
let score = 0;

// Mélange un tableau par destructuration (Fisher–Yates)
function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

async function loadQuestions() {
    const res = await fetch("data/questions.json");
    const allQuestions = await res.json();

    // Mélanger toutes les questions
    shuffle(allQuestions);

    // Garder seulement 10 questions
    questions = allQuestions.slice(0, 10);

    showQuestion();
}

function showQuestion() {
    const q = questions[index];

    document.getElementById("question").textContent = q.question;

    const answersDiv = document.getElementById("answers");
    answersDiv.innerHTML = "";

    q.answers.forEach((answer, i) => {
        const btn = document.createElement("button");
        btn.className = "answer-btn glow-answer";
        btn.textContent = answer;

        btn.onclick = () => {
            const isCorrect = (i === q.correct);

            if (isCorrect) {
                score++;

                // 🔥 Explosion de particules
                const pyro = document.querySelector(".pyro");
                pyro.style.display = "block";

                setTimeout(() => {
                    pyro.style.display = "none";
                }, 1200);
            }

            nextQuestion();
        };

        answersDiv.appendChild(btn);
    });

    document.getElementById("progress").textContent =
        `Question ${index + 1} / 10`;
}

function nextQuestion() {
    index++;

    if (index >= 10) {
        localStorage.setItem("quizScore", score);
        window.location.href = "result.html";
    } else {
        showQuestion();
    }
}

loadQuestions();
