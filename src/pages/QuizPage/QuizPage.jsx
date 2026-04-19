import { useState, useCallback, useMemo, memo } from "react";
import { useQuiz } from "../../hooks/useQuiz";
import { useTimer } from "../../hooks/useTimer";
import { useTheme } from "../../hooks/useTheme";

const QuizPage = memo(function QuizPage() {
  const { state, dispatch } = useQuiz();
  const { isDarkMode } = useTheme();
  const [selectedOption, setSelectedOption] = useState(null);
  const [showFeedback, setShowFeedback] = useState(false);

  const currentQuestion = useMemo(() => {
    return state.questions[state.currentQuestionIndex];
  }, [state.questions, state.currentQuestionIndex]);

  const handleAnswer = useCallback((option) => {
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
  }, [showFeedback, currentQuestion, dispatch, state.settings.timeLimit]);

  const handleTimeUp = useCallback(() => {
    if (!showFeedback) {
      handleAnswer(null);
    }
  }, [showFeedback, handleAnswer]);

  const { timeLeft, resetTimer } = useTimer(
    state.settings.timeLimit,
    handleTimeUp,
    !showFeedback
  );

  const progressPercentage = useMemo(() => {
    return ((state.currentQuestionIndex + 1) / state.questions.length) * 100;
  }, [state.currentQuestionIndex, state.questions.length]);

  const timerBarWidth = useMemo(() => {
    return (timeLeft / state.settings.timeLimit) * 100;
  }, [timeLeft, state.settings.timeLimit]);

  if (!currentQuestion) return (
    <div className="d-flex justify-content-center align-items-center vh-100">
      <div className="spinner-border text-primary" role="status">
        <span className="visually-hidden">Se încarcă...</span>
      </div>
    </div>
  );

  return (
    <div className="quiz-container container py-4">
      <header className="quiz-header d-flex justify-content-between align-items-center mb-4">
        <div className={`timer-display badge p-3 fs-5 ${timeLeft <= 5 ? "bg-danger animate-pulse" : "bg-primary"}`}>
          ⏱️ Timp rămas: {timeLeft}s
        </div>
        
        <div className="progress-text fw-bold fs-5">
          Întrebarea {state.currentQuestionIndex + 1} din {state.questions.length}
        </div>
      </header>

      <div className="progress mb-4" style={{ height: "10px" }}>
        <div 
          className="progress-bar progress-bar-striped progress-bar-animated" 
          role="progressbar" 
          style={{ width: `${progressPercentage}%` }}
        ></div>
      </div>

      <main className={`quiz-main card shadow-lg p-4 ${isDarkMode ? "bg-dark text-white border-secondary" : "bg-white"}`}>
        <div className="timer-bar-container bg-light rounded mb-4" style={{ height: "8px", overflow: "hidden" }}>
            <div 
                className={`timer-bar h-100 transition-all ${timeLeft <= 5 ? "bg-danger" : "bg-success"}`}
                style={{ width: `${timerBarWidth}%`, transition: "width 1s linear" }}
            ></div>
        </div>

        <h2 className="question-text text-center mb-5 fw-bold">{currentQuestion.question}</h2>
        
        <div className="options-grid row g-3">
          {currentQuestion.options.map((option) => {
            let buttonStyle = "btn-outline-primary";
            if (showFeedback) {
              if (option === currentQuestion.correctAnswer) buttonStyle = "btn-success";
              else if (option === selectedOption) buttonStyle = "btn-danger";
              else buttonStyle = "btn-outline-secondary opacity-50";
            }

            return (
              <div key={option} className="col-md-6">
                <button
                  onClick={() => handleAnswer(option)}
                  className={`option-btn btn btn-lg w-100 py-3 fw-semibold shadow-sm transition-all ${buttonStyle}`}
                  disabled={showFeedback}
                >
                  {option}
                </button>
              </div>
            );
          })}
        </div>
      </main>
    </div>
  );
});

export default QuizPage;