// Function to check the quiz answer
function checkAnswer() {
  // The correct answer
  const correctAnswer = "4";

  // Get the selected answer
  const userAnswerElement = document.querySelector('input[name="quiz"]:checked');

  // Get the feedback element
  const feedback = document.getElementById("feedback");

  if (userAnswerElement) {
    const userAnswer = userAnswerElement.value;

    // Compare with correct answer
    if (userAnswer === correctAnswer) {
      feedback.textContent = "Correct! Well done.";
      feedback.style.color = "green";
    } else {
      feedback.textContent = "That's incorrect. Try again!";
      feedback.style.color = "red";
    }
  } else {
    // No option selected
    feedback.textContent = "Please select an answer before submitting.";
    feedback.style.color = "orange";
  }
}

// Attach event listener to the submit button
document.getElementById("submit-answer").addEventListener("click", checkAnswer);
