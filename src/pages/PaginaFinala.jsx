import { useEffect, useCallback, useMemo } from "react";
import { useQuiz } from  "../context/QuizContext";
import { useTheme } from "../context/ThemeContext";
import ScoreCard from "../components/results/ScoreCard";
import CategoryBreakdown from "../components/results/CategoryBreakdown";
import AnswerReview from "../components/results/AnswerReview";
import ScoreHistory from "../components/results/ScoreHistory";

function PaginaFinala() {
  const { state, dispatch } = useQuiz();
  const { theme, toggleTheme } = useTheme();
  const { score, questions, answers, maxStreak, username, history } = state;

  useEffect(() => {
  }, []);

  const handleReset = useCallback(() => {
    dispatch({ type: "RESET" });
  }, [dispatch]);

  const intrebariMap = useMemo(() => {
    let map = {};
    questions.forEach(q => { map[q.id] = q; });
    return map;
  }, [questions]);

  return (
    <div className="resultsPage">
      <div className="resultsHeader">
        <h1>Rezultate</h1>
        <button onClick={toggleTheme}>{theme === "light" ? "🌙" : "☀️"}</button>
      </div>

      <ScoreCard score={score} total={questions.length} maxStreak={maxStreak} username={username} />
      <CategoryBreakdown answers={answers} />
      <AnswerReview answers={answers} intrebariMap={intrebariMap} />
      <ScoreHistory history={history} />

      <div className="actionButtons">
        <button className="resetBtn" onClick={handleReset}>
           Încearcă din nou
        </button>
      </div>
    </div>
  );
}

export default PaginaFinala;