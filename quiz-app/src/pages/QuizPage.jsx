import React, { useContext } from "react";
import { QuizContext } from "../context/QuizContext";
import QuestionCard from "../components/QuestionCard";

export default function QuizPage() {
  const { state } = useContext(QuizContext);
  const currentQuestion = state.questions[state.currentIndex];

  return (
    <div className="p-4">
      <h2 className="text-lg font-bold mb-2">
        Intrebarea {state.currentIndex + 1} din {state.questions.length}
      </h2>
      {currentQuestion && <QuestionCard question={currentQuestion} />}
    </div>
  );
}