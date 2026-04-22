import React, { useContext } from "react";
import { QuizContext } from "../context/QuizContext";
import useTimer from "../hooks/useTimer";

export default function QuestionCard({ question }) {
  const { state, dispatch } = useContext(QuizContext);

  const { time, reset } = useTimer(15, () => {
    dispatch({ type: "ANSWER_QUESTION", payload: { question, option: null, correct: false } });

    if (state.currentIndex + 1 < state.questions.length) {
      dispatch({ type: "NEXT_QUESTION" });
      reset(); 
    } else {
      const score = state.answers.filter(a => a.correct).length;
      dispatch({ type: "FINISH", payload: { user: state.user, score, total: state.questions.length } });
    }
  });

  const handleAnswer = (option) => {
    const correct = option === question.answer;
    dispatch({ type: "ANSWER_QUESTION", payload: { question, option, correct } });

    if (state.currentIndex + 1 < state.questions.length) {
      dispatch({ type: "NEXT_QUESTION" });
      reset(); 
    } else {
      const score = state.answers.filter(a => a.correct).length + (correct ? 1 : 0);
      dispatch({ type: "FINISH", payload: { user: state.user, score, total: state.questions.length } });
    }
  };

  const progress = (time / 15) * 100;

  return (
    <div className="bg-gray-50 dark:bg-gray-700 rounded-lg shadow-md p-6">
      <h3 className="text-lg font-semibold mb-2">{question.question}</h3>
      <p className="text-sm mb-2 text-gray-600 dark:text-gray-300">
        Categorie: {question.category} | Dificultate: {question.difficulty}
      </p>

      {/* Timer vizual */}
      <div className="mb-4">
        <p className="font-bold text-red-600 dark:text-red-400">⏳ Timp rămas: {time}s</p>
        <div className="w-full bg-gray-300 dark:bg-gray-600 rounded h-2 mt-2">
          <div
            className="bg-blue-600 h-2 rounded transition-all duration-1000"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      </div>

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