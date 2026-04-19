import { useState, useMemo, useCallback, memo } from "react";
import { useQuiz } from "../../hooks/useQuiz";
import { useTheme } from "../../hooks/useTheme";

const ResultsPage = memo(function ResultsPage() {
  const { state, dispatch } = useQuiz();
  const { isDarkMode } = useTheme();
  const [filter, setFilter] = useState("Toate");

  const statsByCategory = useMemo(() => {
    const stats = {};
    state.questions.forEach((q) => {
      if (!stats[q.category]) {
        stats[q.category] = { total: 0, correct: 0 };
      }
      stats[q.category].total++;

      const userAns = state.userAnswers.find((a) => a.questionId === q.id);
      if (userAns && userAns.answer === q.correctAnswer) {
        stats[q.category].correct++;
      }
    });
    return stats;
  }, [state.questions, state.userAnswers]);

  const filteredAnswers = useMemo(() => {
    return state.questions
      .map((q) => {
        const userAns = state.userAnswers.find((a) => a.questionId === q.id);
        return { ...q, userSelection: userAns?.answer };
      })
      .filter((item) => {
        if (filter === "Corecte") return item.userSelection === item.correctAnswer;
        if (filter === "Gresite") return item.userSelection !== item.correctAnswer;
        return true;
      });
  }, [state.questions, state.userAnswers, filter]);

  const handleReset = useCallback(() => {
    dispatch({ type: "RESET" });
  }, [dispatch]);

  const handleFilterChange = useCallback((newFilter) => {
    setFilter(newFilter);
  }, []);

  return (
    <div className="results-container container py-5">
      <div className={`card shadow-lg p-4 ${isDarkMode ? "bg-dark text-white border-secondary" : "bg-white"}`}>
        <h2 className="text-center mb-4 display-6">
          Rezultate pentru <span className="text-primary fw-bold">{state.userName}</span>
        </h2>

        <section className="categories-stats mb-5">
          <h3 className="h5 mb-3 border-bottom pb-2">Statistici pe categorii</h3>
          <div className="row g-3">
            {Object.entries(statsByCategory).map(([name, data]) => (
              <div key={name} className="col-md-4">
                <div className={`card h-100 shadow-sm text-center p-3 ${isDarkMode ? "bg-secondary text-white" : "bg-light"}`}>
                  <h4 className="h6 fw-bold">{name}</h4>
                  <p className="mb-1 fs-4 fw-bold">{data.correct} / {data.total}</p>
                  <div className="progress" style={{ height: "8px" }}>
                    <div
                      className="progress-bar bg-success"
                      role="progressbar"
                      style={{ width: `${(data.correct / data.total) * 100}%` }}
                    ></div>
                  </div>
                  <small className="d-block mt-2">{Math.round((data.correct / data.total) * 100)}% Corect</small>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="filters d-flex justify-content-center gap-2 mb-4">
          {["Toate", "Corecte", "Gresite"].map((f) => (
            <button
              key={f}
              onClick={() => handleFilterChange(f)}
              className={`btn ${filter === f ? "btn-primary" : "btn-outline-primary"}`}
            >
              {f}
            </button>
          ))}
        </section>

        <section className="answers-details mb-4">
          {filteredAnswers.map((item) => {
            const isCorrect = item.userSelection === item.correctAnswer;
            return (
              <div
                key={item.id}
                className={`card mb-3 border-0 border-start border-5 shadow-sm ${
                  isCorrect ? "border-success bg-success bg-opacity-10" : "border-danger bg-danger bg-opacity-10"
                }`}
              >
                <div className="card-body p-3">
                  <p className="mb-2 fw-bold">
                    <span className={isCorrect ? "text-success" : "text-danger"}>
                      {isCorrect ? "✔" : "✘"}
                    </span>{" "}
                    {item.question}
                  </p>
                  <p className="mb-1 small">
                    <strong>Răspunsul tău:</strong> {item.userSelection || "Niciunul (Timp expirat)"}
                  </p>
                  {!isCorrect && (
                    <p className="mb-0 small text-success">
                      <strong>Răspuns corect:</strong> {item.correctAnswer}
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </section>

        <div className="text-center border-top pt-4">
          <button onClick={handleReset} className="btn btn-primary btn-lg px-5 shadow-sm">
            Joacă din nou
          </button>
        </div>
      </div>
    </div>
  );
});

export default ResultsPage;