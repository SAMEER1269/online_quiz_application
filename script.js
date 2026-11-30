// Questions and correct answers are stored in an array of objects.
const questions = [
    {
        question: "1. Did the quiz open successfully?",
        options: ["Yes", "Why", "No", "What?"],
        answer: "Yes"
    },
    {
        question: "2. Which language is used to style a web page?",
        options: ["HTML", "Java", "CSS", "C++"],
        answer: "CSS"
    },
    {
        question: "3. Which period is this?",
        options: ["1st", "2nd", "5th", "6th"],
        answer: "1st"
    },
    {
        question: "4. Which HTML tag is used to create a hyperlink?",
        options: ["link", "a", "p", "img"],
        answer: "a"
    },
    {
        question: "5. What is the name of this class?",
        options: ["IBM", "IILP", "Web Designing and Cloud Foundations", "Industry Aligned Course"],
        answer: "IILP"
    }
];

const questionsContainer = document.getElementById("questions");
const quizForm = document.getElementById("quizForm");
const result = document.getElementById("result");
const restartBtn = document.getElementById("restartBtn");

// Display all questions and their four options.
function showQuestions() {
    questionsContainer.innerHTML = "";

    for (let i = 0; i < questions.length; i++) {
        let questionHTML = `<div class="question">
            <h3>${questions[i].question}</h3>`;

        for (let j = 0; j < questions[i].options.length; j++) {
            const option = questions[i].options[j];

            questionHTML += `
                <label class="option">
                    <input type="radio" name="question${i}" value="${option}">
                    ${option}
                </label>`;
        }

        questionHTML += "</div>";
        questionsContainer.innerHTML += questionHTML;
    }
}

// Check answers and calculate the score.
quizForm.addEventListener("submit", function(event) {
    event.preventDefault();

    let score = 0;

    for (let i = 0; i < questions.length; i++) {
        const selectedAnswer = document.querySelector(
            `input[name="question${i}"]:checked`
        );

        if (selectedAnswer && selectedAnswer.value === questions[i].answer) {
            score++;
        }
    }

    result.textContent = "Your final score is " + score + " out of " + questions.length + ".";
    document.getElementById("submitBtn").disabled = true;
    restartBtn.hidden = false;
});

// Start the quiz again.
restartBtn.addEventListener("click", function() {
    quizForm.reset();
    result.textContent = "";
    document.getElementById("submitBtn").disabled = false;
    restartBtn.hidden = true;
});

// Show the questions when the page opens.
showQuestions();
