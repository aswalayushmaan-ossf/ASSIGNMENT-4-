
// Array to store quiz questions and answers
let quizQuestions = [
    {
        question: "What is the capital of India?",
        answer: "delhi"
    },
    {
        question: "Which language is used for web designing?",
        answer: "html"
    },
    {
        question: "What is 5 + 5?",
        answer: "10"
    },
    {
        question: "Which planet is known as the Red Planet?",
        answer: "mars"
    },
    {
        question: "What does CSS stand for?",
        answer: "cascading style sheets"
    }
];

// Function to run the quiz
function runQuiz() {

    // Initialize score
    let score = 0;

    // Loop through all questions
    for (let i = 0; i < quizQuestions.length; i++) {

        // Ask question from user
        let userAnswer = prompt(quizQuestions[i].question);

        // Convert answer to lowercase and remove spaces
        userAnswer = userAnswer.toLowerCase().trim();

        // Check the answer
        if (userAnswer === quizQuestions[i].answer) {

            alert("Correct Answer!");

            // Increase score
            score++;

        } else {

            alert("Wrong Answer! Correct answer is: " + quizQuestions[i].answer);
        }
    }

    // Display final score
    alert("Quiz Completed! Your Score is: " + score + " out of " + quizQuestions.length);
}

// Start the quiz
runQuiz();
