const question = [
    {
        question: "Who is known as the 'God of Cricket'?",
        answers: [
            { text: "Virat Kohli", correct: false },
            { text: "MS Dhoni", correct: false },
            { text: "Sachin Tendulkar", correct: true },
            { text: "Kapil Dev", correct: false }
        ]
    },
    {
        question: "Which country won the ICC Cricket World Cup in 2019?",
        answers: [
            { text: "India", correct: false },
            { text: "Australia", correct: false },
            { text: "England", correct: true },
            { text: "New Zealand", correct: false }
        ]
    },
    {
        question: "How many players are there in a cricket team?",
        answers: [
            { text: "9", correct: false },
            { text: "10", correct: false },
            { text: "11", correct: true },
            { text: "12", correct: false }
        ]
    },
    {
        question: "Who was the first captain to win the Cricket World Cup for India?",
        answers: [
            { text: "MS Dhoni", correct: false },
            { text: "Sourav Ganguly", correct: false },
            { text: "Kapil Dev", correct: true },
            { text: "Rohit Sharma", correct: false }
        ]
    },
    {
        question: "What is the maximum number of overs in a T20 match per side?",
        answers: [
            { text: "10 overs", correct: false },
            { text: "20 overs", correct: true },
            { text: "40 overs", correct: false },
            { text: "50 overs", correct: false }
        ]
    },
    {
        question: "Which stadium is the largest cricket stadium in the world?",
        answers: [
            { text: "Melbourne Cricket Ground", correct: false },
            { text: "Lord's Cricket Ground", correct: false },
            { text: "Narendra Modi Stadium", correct: true },
            { text: "Eden Gardens", correct: false }
        ]
    },
    {
        question: "Who has scored the most international centuries in cricket?",
        answers: [
            { text: "Ricky Ponting", correct: false },
            { text: "Sachin Tendulkar", correct: true },
            { text: "Virat Kohli", correct: false },
            { text: "Kumar Sangakkara", correct: false }
        ]
    }
];

const questionElement = document.getElementById("question");      
const answerButtons = document.getElementById("answers");
const nextButton = document.getElementById("next-btn");

let currentQuestionIndex = 0;
let score = 0;

function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    nextButton.innerHTML = "Next";
    showQuestion();
}
 
function showQuestion() {
    resetState();
    let currentQuestion = question[currentQuestionIndex];
    let questionNo = currentQuestionIndex + 1;
    questionElement.innerHTML = questionNo + ". " + currentQuestion.question; 
    currentQuestion.answers.forEach(answer => {
        const button = document.createElement("button");
        button.innerHTML = answer.text;
        button.classList.add("btn");
        answerButtons.appendChild(button);
        if (answer.correct) {
            button.dataset.correct = answer.correct;
        }
        button.addEventListener("click", selectAnswer);
    });
}  

function resetState() {
    nextButton.style.display = "none";  
    while (answerButtons.firstChild) {
        answerButtons.removeChild(answerButtons.firstChild);
    }
}

function selectAnswer(e) {
    const selectedBtn = e.target;
    const isCorrect = selectedBtn.dataset.correct === "true";
    if (isCorrect) {
        selectedBtn.classList.add("correct");
        score++;
    } else {
        selectedBtn.classList.add("incorrect");
    }
    Array.from(answerButtons.children).forEach(button => {
        if (button.dataset.correct === "true") {
            button.classList.add("correct");
        }
        button.disabled = true;
    });
    nextButton.style.display = "block";
}

function showScore() {
    resetState();
    questionElement.innerHTML = `Your Score: ${score} out of ${question.length}!`;
    nextButton.innerHTML = "Play Again";
    nextButton.style.display = "block";
}

function handleNextButton() {
    currentQuestionIndex++;
    if(currentQuestionIndex < question.length) {
        showQuestion();
    } else {
        // Do not show the numeric score; show a simple completion message instead
        resetState();
        questionElement.innerHTML = "Score: " + score + " out of " + question.length + "! Quiz Completed!";
        nextButton.innerHTML = "Play Again";
        nextButton.style.display = "block";
    }
}

nextButton.addEventListener("click", () => {
    // If button currently offers to play again, restart; otherwise advance
    if (nextButton.innerHTML === "Play Again") {
        startQuiz();
    } else {
        handleNextButton();
    }
});


startQuiz();