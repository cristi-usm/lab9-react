import { useCallback } from "react";
import { useQuiz } from "../context/QuizContext";
import { useTheme } from "../context/ThemeContext";
import QuestionCard from "../components/quiz/QuestionCard";
import TimerBar from "../components/quiz/TimerBar";
import StreakCounter from "../components/quiz/StreakCounter";
import ProgressBar from "../components/quiz/ProgressBar";

function PaginaFormular() {
  const { state, dispatch } = useQuiz();
  const { theme, toggleTheme } = useTheme();
  const { questions, currentIndex, streak, username, timeLimit } = state;

  let intrebareaCurenta = questions[currentIndex];

  const handleAnswer = useCallback((selectedAnswer, isCorrect) => {
    dispatch({
      type: "ANSWER_QUESTION",
      payload: {
        questionId: intrebareaCurenta.id,
        selectedAnswer,
        isCorrect,
        category: intrebareaCurenta.category,
        difficulty: intrebareaCurenta.difficulty
      }
    });
  }, [intrebareaCurenta, dispatch]);

  const handleExpire = useCallback(() => {
    handleAnswer(null, false);
  }, [handleAnswer]);

  return (
    <div className="quizPage">
      <div className="quizHeader">
        <span>👤 {username}</span>
        <button onClick={toggleTheme}>{theme === "light" ? "🌙" : "☀️"}</button>
      </div>

      <ProgressBar current={currentIndex + 1} total={questions.length} />
      <StreakCounter streak={streak} />

      <TimerBar
        timeLimit={timeLimit}
        onExpire={handleExpire}
        questionIndex={currentIndex}
      />

      <QuestionCard
        key={intrebareaCurenta.id}
        question={intrebareaCurenta}
        onAnswer={handleAnswer}
      />
    </div>
  );
}

export default PaginaFormular;
