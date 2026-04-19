import { useState, useCallback, useMemo, memo } from "react";
import { useQuiz } from "../../hooks/useQuiz";
import { useTimer } from "../../hooks/useTimer";
import { useTheme } from "../../hooks/useTheme";
import { QuizOption } from "../../components/QuizOption";

const QuizPage = memo(function QuizPage() {
  const { state, dispatch } = useQuiz();
  const { isDarkMode } = useTheme();
  const [selectedOption, setSelectedOption] = useState(null);
  const [showFeedback, setShowFeedback] = useState(false);

  const currentQuestion = useMemo(() => {
    return state.questions[state.currentQuestionIndex];
  }, [state.questions, state.currentQuestionIndex]);

  const shuffledOptions = useMemo(() => {
    if (!currentQuestion) return [];
    return [...currentQuestion.options].sort(() => Math.random() - 0.5);
  }, [currentQuestion]);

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
      <header className="quiz-header d-flex justify-content-between align-items-start mb-4">
        <div className="d-flex flex-column gap-2">
          <div className={`badge p-3 fs-6 shadow-sm ${state.settings.timeLimit > 0 && timeLeft <= 5 ? "bg-danger animate-pulse" : "bg-primary"}`}>
            ⏱️ {state.settings.timeLimit === 0 ? "Fără limită" : `Timp: ${timeLeft}s`}
          </div>
          
            <div className="badge p-3 fs-6 bg-warning text-dark shadow-sm d-flex align-items-center gap-2 border border-white">
              🔥 Streak: <span className="fw-bold fs-5">{state.streak}</span>
                Max Streak: <span className="fw-bold fs-5">{state.maxStreak}</span>
            </div>
        
        </div>
        
        <div className="text-end">
          <div className="progress-text fw-bold fs-6 text-uppercase mb-2">
            Întrebarea {state.currentQuestionIndex + 1} / {state.questions.length}
          </div>
          <button 
            className="btn btn-outline-danger btn-sm fw-bold shadow-sm"
            onClick={() => {
              if(window.confirm("Ești sigur că vrei să abandonezi testul? Scorul nu va fi salvat.")) {
                dispatch({ type: "RESET" });
              }
            }}
          >
            ✖ Abandonează
          </button>
        </div>
      </header>

      <div className="progress mb-4" style={{ height: "12px" }}>
        <div 
          className="progress-bar progress-bar-striped progress-bar-animated bg-info" 
          role="progressbar" 
          style={{ width: `${progressPercentage}%` }}
        ></div>
      </div>

      <main className={`quiz-main card shadow-lg p-4 border-0 ${isDarkMode ? "bg-dark text-white border-secondary" : "bg-white"}`}>
        <div className="timer-bar-container bg-light rounded mb-5 shadow-sm" style={{ height: "10px", overflow: "hidden" }}>
            <div 
                className={`timer-bar h-100 transition-all ${timeLeft <= 5 ? "bg-danger" : "bg-success"}`}
                style={{ width: `${timerBarWidth}%`, transition: "width 1s linear" }}
            ></div>
        </div>

        <h2 className="question-text text-center mb-5 fw-bold px-3">{currentQuestion.question}</h2>
        
        <div className="options-grid row g-4">
          {shuffledOptions.map((option) => (
            <QuizOption 
              key={option}
              option={option}
              handleAnswer={handleAnswer}
              showFeedback={showFeedback}
              isCorrect={option === currentQuestion.correctAnswer}
              isSelected={option === selectedOption}
            />
          ))}
        </div>
      </main>
    </div>
  );
});

export default QuizPage;