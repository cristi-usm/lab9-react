import { useState} from "react";
import { useQuiz } from "../../hooks/useQuiz";
import { useTimer } from "../../hooks/useTimer"; // Importăm hook-ul

export default function QuizPage() {
  const { state, dispatch } = useQuiz();
  const [selectedOption, setSelectedOption] = useState(null);
  const [showFeedback, setShowFeedback] = useState(false);
 console.log(state)
  const currentQuestion = state.questions[state.currentQuestionIndex];

  const handleTimeUp = () => {
    if (!showFeedback) {
      handleAnswer(null); 
    }
  };

  const { timeLeft, resetTimer } = useTimer(
    state.settings.timeLimit, 
    handleTimeUp, 
    !showFeedback
  );

  function handleAnswer(option) {
    if (showFeedback) return;

    setSelectedOption(option);
    setShowFeedback(true);

    setTimeout(() => {
      dispatch({
        type: "ANSWER_QUESTION",
        payload: {
          questionId: currentQuestion.id,
          answer: option,
          correctAnswer: currentQuestion.correctAnswer,
          category: currentQuestion.category,
        },
      });
      setShowFeedback(false);
      setSelectedOption(null);
      resetTimer(state.settings.timeLimit); 
    }, 1000);
  }

  if (!currentQuestion) return <div>Se încarcă...</div>;

  return (
    <div className="quiz-container">
      <header className="quiz-header">
        {/* Cerința: Timer vizual */}
        <div className={`timer-display ${timeLeft <= 5 ? "warning" : ""}`}>
          ⏱️ Timp rămas: {timeLeft}s
        </div>
        
        <div className="progress">
          {state.currentQuestionIndex + 1} / {state.questions.length}
        </div>
      </header>

      <main className="quiz-main">
        <div className="timer-bar-container">
            <div 
                className="timer-bar" 
                style={{ width: `${(timeLeft / state.settings.timeLimit) * 100}%` }}
            ></div>
        </div>

        <h2 className="question-text">{currentQuestion.question}</h2>
        
        <div className="options-grid">
          {currentQuestion.options.map((option) => {
            let buttonClass = "";
            if (showFeedback) {
              if (option === currentQuestion.correctAnswer) buttonClass = "correct";
              else if (option === selectedOption) buttonClass = "wrong";
            }

            return (
              <button
                key={option}
                onClick={() => handleAnswer(option)}
                className={`option-btn ${buttonClass}`}
                disabled={showFeedback}
              >
                {option}
              </button>
            );
          })}
        </div>
      </main>
    </div>
  );
}