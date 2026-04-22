import React, { useContext, useMemo } from "react";
import { QuizContext } from "../context/QuizContext";
import ResultCard from "../components/ResultCard";

export default function ResultsPage() {
  const { state, dispatch } = useContext(QuizContext);

  const score = state.answers.filter(a => a.correct).length;
  const percentage = ((score / state.questions.length) * 100).toFixed(2);

  const breakdown = useMemo(() => {
    const categories = {};
    state.answers.forEach(a => {
      if (!categories[a.question.category]) {
        categories[a.question.category] = { correct: 0, total: 0 };
      }
      categories[a.question.category].total++;
      if (a.correct) categories[a.question.category].correct++;
    });
    return categories;
  }, [state.answers]);

  return (
    <div className="bg-gray-50 dark:bg-gray-700 rounded-lg shadow-md p-6">
      <h2 className="text-xl font-bold mb-2">🏆 Rezultate</h2>
      <p>Scor final: {score}/{state.questions.length} ({percentage}%)</p>

      <h3 className="mt-4 font-bold">Breakdown pe categorii:</h3>
      <ul>
        {Object.entries(breakdown).map(([cat, val]) => (
          <li key={cat}>{cat}: {val.correct}/{val.total}</li>
        ))}
      </ul>

      <h3 className="mt-4 font-bold">Revizuire raspunsuri:</h3>
      {state.answers.map((a, idx) => (
        <ResultCard key={idx} answer={a} />
      ))}

      <button
        onClick={() => dispatch({ type: "RESET" })}
        className="mt-4 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
      >
        Incearcă din nou
      </button>
    </div>
  );
}