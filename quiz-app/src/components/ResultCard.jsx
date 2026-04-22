import React from "react";

export default function ResultCard({ answer }) {
  return (
    <div className="border p-3 mb-2 rounded bg-gray-50 dark:bg-gray-700">
      <p><strong>Întrebare:</strong> {answer.question.question}</p>
      <p><strong>Răspuns dat:</strong> {answer.option || "Niciun răspuns"}</p>
      {!answer.correct && (
        <p><strong>Corect era:</strong> {answer.question.answer}</p>
      )}
      <p className={answer.correct ? "text-green-600" : "text-red-600"}>
        {answer.correct ? "Corect ✅" : "Greșit ❌"}
      </p>
    </div>
  );
}