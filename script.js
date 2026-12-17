const tests = {
    english: {
        title: "ENGLISH",
        questions: [
            {
                question: "Choose the correct option: She ___ to school every day.",
                answers: ["go", "goes", "going", "gone"],
                correct: 1
            },
            {
                question: "If I ___ more time, I would learn another language.",
                answers: ["have", "will have", "had", "has"],
                correct: 2
            },
            {
                question: "Choose the synonym of 'significant'.",
                answers: ["Important", "Tiny", "Ordinary", "Unusual"],
                correct: 0
            },
            {
                question: "They have lived here ___ 2020.",
                answers: ["for", "since", "during", "from"],
                correct: 1
            },
            {
                question: "The book ___ by millions of people.",
                answers: ["read", "reads", "is read", "reading"],
                correct: 2
            }
        ]
    },

    math: {
        title: "MATHEMATICS",
        questions: [
            {
                question: "Solve the equation: 2x + 6 = 16",
                answers: ["x = 4", "x = 5", "x = 6", "x = 8"],
                correct: 1
            },
            {
                question: "What is √144?",
                answers: ["10", "11", "12", "14"],
                correct: 2
            },
            {
                question: "Calculate: 3² + 4²",
                answers: ["12", "20", "25", "49"],
                correct: 2
            },
            {
                question: "What is the value of 5 × (8 − 3)?",
                answers: ["15", "20", "25", "30"],
                correct: 2
            },
            {
                question: "What is the derivative of x²?",
                answers: ["x", "2x", "x³", "2"],
                correct: 1
            }
        ]
    }
};

let currentSubject = "";
let currentQuestion = 0;
let score = 0;
let selectedAnswer = null;

function showHome() {
    document.getElementById("home").classList.remove("hidden");
    document.getElementById("subjects").classList.remove("hidden");
    document.getElementById("about").classList.remove("hidden");
    document.getElementById("testArea").classList.add("hidden");

    window.scrollTo({ top: 0, behavior: "smooth" });
}

function showTests() {
    document.getElementById("subjects").scrollIntoView({
        behavior: "smooth"
    });
}

function selectSubject(subject) {
    if (subject === "English") {
        startTest("english");
    } else {
        startTest("math");
    }
}

function startTest(subject) {
    currentSubject = subject;
    currentQuestion = 0;
    score = 0;
    selectedAnswer = null;

    document.getElementById("home").classList.add("hidden");
    document.getElementById("subjects").classList.add("hidden");
    document.getElementById("about").classList.add("hidden");
    document.getElementById("testArea").classList.remove("hidden");

    document.getElementById("testSubject").textContent =
        tests[subject].title;

    renderQuestion();

    document.getElementById("testArea").scrollIntoView({
        behavior: "smooth"
    });
}

function renderQuestion() {
    const test = tests[currentSubject];
    const question = test.questions[currentQuestion];

    selectedAnswer = null;

    const progress =
        (currentQuestion / test.questions.length) * 100;

    document.getElementById("progressBar").style.width =
        progress + "%";

    const answersHTML = question.answers.map((answer, index) => `
        <button class="answer-option"
            onclick="chooseAnswer(${index})">
            ${String.fromCharCode(65 + index)}. ${answer}
        </button>
    `).join("");

    document.getElementById("testContent").innerHTML = `
        <div class="question-number">
            QUESTION ${currentQuestion + 1} / ${test.questions.length}
        </div>

        <h2 class="question-title">${question.question}</h2>

        <div class="answers">
            ${answersHTML}
        </div>

        <button class="next-btn" id="nextButton"
            onclick="nextQuestion()" disabled>
            ${currentQuestion === test.questions.length - 1
                ? "Завершити тест"
                : "Наступне питання →"}
        </button>
    `;
}

function chooseAnswer(index) {
    selectedAnswer = index;

    const buttons = document.querySelectorAll(".answer-option");

    buttons.forEach((button, i) => {
        button.classList.toggle("selected", i === index);
    });

    document.getElementById("nextButton").disabled = false;
}

function nextQuestion() {
    if (selectedAnswer === null) return;

    const test = tests[currentSubject];

    if (selectedAnswer === test.questions[currentQuestion].correct) {
        score++;
    }

    currentQuestion++;

    if (currentQuestion < test.questions.length) {
        renderQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    const total = tests[currentSubject].questions.length;
    const percentage = Math.round((score / total) * 100);

    document.getElementById("progressBar").style.width = "100%";

    let message = "Є над чим попрацювати!";
    if (percentage >= 80) {
        message = "Чудовий результат!";
    } else if (percentage >= 60) {
        message = "Хороша робота!";
    }

    document.getElementById("testContent").innerHTML = `
        <div class="result-card">
            <div class="eyebrow">TEST COMPLETED</div>
            <h2>${message}</h2>
            <div class="result-score">${percentage}%</div>
            <p>Твій результат: ${score} правильних відповідей із ${total}.</p>
            <button class="next-btn" onclick="startTest(currentSubject)">
                Пройти ще раз
            </button>
            <button class="back-btn" onclick="showHome()">
                Повернутися на головну
            </button>
        </div>
    `;
}
