let allQuestions = [];
let selected = [];
let userAnswers = {};
let index = 0;
let total = 15;

let startBox = document.getElementById("startBox");
let quizBox = document.getElementById("quizBox");
let resultBox = document.getElementById("resultBox");

let questionText = document.getElementById("questionText");
let optionsArea = document.getElementById("optionsArea");

let startBtn = document.getElementById("startBtn");
let nextBtn = document.getElementById("nextBtn");
let prevBtn = document.getElementById("prevBtn");
let submitBtn = document.getElementById("submitBtn");
let restartBtn = document.getElementById("restartBtn");

startBtn.onclick = loadQuestions;
nextBtn.onclick = nextQuestion;
prevBtn.onclick = prevQuestion;
submitBtn.onclick = showResults;
restartBtn.onclick = restartQuiz;

// Load questions
function loadQuestions() {
    fetch("questions.json")
        .then(res => res.json())
        .then(data => {
            allQuestions = data;

            //simply take first 15 questions
            selected = allQuestions.slice(0, total);

            startBox.classList.add("hide");
            quizBox.classList.remove("hide");

            showQuestion();
        });
}

// Show the current question
function showQuestion() {
    let q = selected[index];

    questionText.textContent = (index + 1) + ". " + q.question;

    optionsArea.innerHTML = "";

    for (let i = 0; i < q.options.length; i++) {
        let optDiv = document.createElement("div");
        optDiv.className = "option";

        let radio = document.createElement("input");
        radio.type = "radio";
        radio.name = "option";
        radio.value = i;

        if (userAnswers[index] === i) {
            radio.checked = true;
        }

        radio.onchange = function () {
            userAnswers[index] = i;
        };

        let label = document.createElement("label");
        label.textContent = q.options[i];

        optDiv.appendChild(radio);
        optDiv.appendChild(label);

        optionsArea.appendChild(optDiv);
    }

    prevBtn.disabled = index === 0;

    nextBtn.classList.remove("hide");
    submitBtn.classList.add("hide");

    if (index === total - 1) {
        nextBtn.classList.add("hide");
        submitBtn.classList.remove("hide");
    }
}

function nextQuestion() {
    index++;
    showQuestion();
}

function prevQuestion() {
    index--;
    showQuestion();
}

function showResults() {
    quizBox.classList.add("hide");
    resultBox.classList.remove("hide");

    let correct = 0;
    let attempted = 0;

    let reviewHTML = "";

    for (let i = 0; i < selected.length; i++) {
        let q = selected[i];
        let userPick = userAnswers[i];

        if (userPick !== undefined) {
            attempted++;
            if (userPick === q.answer) {
                correct++;
            }
        }

        reviewHTML += "<p><b>" + (i + 1) + ". " + q.question + "</b></p>";
        reviewHTML += "<ul>";

        for (let j = 0; j < q.options.length; j++) {
            let optionText = q.options[j];

            if (j === q.answer) {
                reviewHTML += "<li style='color:green;'>" + optionText + " ✔</li>";
            } else if (j === userPick) {
                reviewHTML += "<li style='color:red;'>" + optionText + " ✘</li>";
            } else {
                reviewHTML += "<li>" + optionText + "</li>";
            }
        }

        reviewHTML += "</ul><hr>";
    }

    document.getElementById("totalQ").textContent = total;
    document.getElementById("attemptedQ").textContent = attempted;
    document.getElementById("correctQ").textContent = correct;
    document.getElementById("wrongQ").textContent = attempted - correct;

    document.getElementById("reviewArea").innerHTML = reviewHTML;
}

function restartQuiz() {
    location.reload();
}