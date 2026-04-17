import { useState, useMemo } from "react";
import { useQuiz } from "../../hooks/useQuiz";

export default function ResultsPage() {
  const { state, dispatch } = useQuiz();
  const [filter, setFilter] = useState("Toate"); // "Toate", "Corecte", "Gresite"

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
    return state.questions.map(q => {
      const userAns = state.userAnswers.find(a => a.questionId === q.id);
      return { ...q, userSelection: userAns?.answer };
    }).filter(item => {
      if (filter === "Corecte") return item.userSelection === item.correctAnswer;
      if (filter === "Gresite") return item.userSelection !== item.correctAnswer;
      return true;
    });
  }, [state.questions, state.userAnswers, filter]);

  return (
    <div className="results-container">
      <h2>Rezultate pentru {state.userName}</h2>
      
      <section className="categories-stats">
        <h3>Pe categorii</h3>
        <div style={{ display: 'flex', gap: '10px' }}>
          {Object.entries(statsByCategory).map(([name, data]) => (
            <div key={name} className="category-card" style={{ border: '1px solid #ccc', padding: '10px' }}>
              <h4>{name}</h4>
              <p>{data.correct} / {data.total}</p>
              <p>{Math.round((data.correct / data.total) * 100)}%</p>
            </div>
          ))}
        </div>
      </section>

      <section className="filters" style={{ margin: '20px 0' }}>
        <button onClick={() => setFilter("Toate")}>Toate</button>
        <button onClick={() => setFilter("Corecte")}>Corecte</button>
        <button onClick={() => setFilter("Gresite")}>Greșite</button>
      </section>

      <section className="answers-details">
        {filteredAnswers.map((item) => {
          const isCorrect = item.userSelection === item.correctAnswer;
          return (
            <div key={item.id} className={`answer-item ${isCorrect ? 'bg-green' : 'bg-red'}`} style={{ marginBottom: '10px', padding: '10px', borderLeft: '5px solid' }}>
              <p><strong>{isCorrect ? "✔" : "✘"} {item.question}</strong></p>
              <p>Răspunsul tău: {item.userSelection || "Niciunul (Timp expirat)"}</p>
              {!isCorrect && <p style={{ color: 'green' }}>Răspuns corect: {item.correctAnswer}</p>}
            </div>
          );
        })}
      </section>

      <button onClick={() => dispatch({ type: "RESET" })}>Joacă din nou</button>
    </div>
  );
}