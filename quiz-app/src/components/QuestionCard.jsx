import React, { useContext } from "react";
import { QuizContext } from "../context/QuizContext";

export default function QuestionCard({ question }) {
  const { state, dispatch } = useContext(QuizContext);

  const handleAnswer = (option) => {
    const correct = option === question.answer;
    dispatch({ type: "ANSWER_QUESTION", payload: { question, option, correct } });

    if (state.currentIndex + 1 < state.questions.length) {
      dispatch({ type: "NEXT_QUESTION" });
    } else {
      const score = state.answers.filter(a => a.correct).length + (correct ? 1 : 0);
      dispatch({ type: "FINISH", payload: { user: state.user, score, total: state.questions.length } });
    }
  };

  return (
    <div className="bg-gray-50 dark:bg-gray-700 rounded-lg shadow-md p-6">
      <h3 className="text-lg font-semibold mb-2">{question.question}</h3>
      <p className="text-sm mb-2 text-gray-600 dark:text-gray-300">
        Categorie: {question.category} | Dificultate: {question.difficulty}
      </p>
      <div className="grid grid-cols-2 gap-3">
        {question.options.map((opt, idx) => (
          <button
            key={idx}
            onClick={() => handleAnswer(opt)}
            className="px-4 py-2 rounded border hover:bg-blue-500 hover:text-white transition"
          >
            {opt}
          </button>
        ))}
      </div>
    </div>
  );
}