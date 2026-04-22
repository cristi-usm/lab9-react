import React, { useContext, useState } from "react";
import { QuizContext } from "../context/QuizContext";
import questions from "../data/questions.json";

export default function StartPage() {
  const { dispatch } = useContext(QuizContext);
  const [user, setUser] = useState("");
  const [category, setCategory] = useState("Toate");
  const [numQuestions, setNumQuestions] = useState(5);

  const startQuiz = () => {
    if (!user) return alert("Introdu un nume!");
    const filtered = category === "Toate" ? questions : questions.filter(q => q.category === category);
    const selected = filtered.slice(0, numQuestions);
    dispatch({ type: "START_QUIZ", payload: { user, questions: selected, currentIndex: 0, answers: [], streak: 0 } });
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
      <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-gray-100">Configurare Quiz</h2>
      <input
        value={user}
        onChange={e => setUser(e.target.value)}
        placeholder="Nume utilizator"
        className="w-full p-2 mb-3 border rounded focus:ring-2 focus:ring-blue-500"
      />
      <select value={category} onChange={e => setCategory(e.target.value)} className="w-full p-2 mb-3 border rounded">
        <option>Toate</option>
        <option>Nutritie</option>
        <option>Gastronomie</option>
        <option>Cultura culinara</option>
      </select>
      <select value={numQuestions} onChange={e => setNumQuestions(Number(e.target.value))} className="w-full p-2 mb-3 border rounded">
        <option value={5}>5</option>
        <option value={10}>10</option>
        <option value={15}>15</option>
      </select>
      <button onClick={startQuiz} className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition">
        Start
      </button>
    </div>
  );
}