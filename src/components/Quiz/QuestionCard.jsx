
import AnswerButton from "./AnswerButton";
import { useState, useCallback, memo } from "react";


const QuestionCard = memo(function QuestionCard({ question, onAnswer }) {
  const [selectat, setSelectat] = useState(null);

  const handleClick = useCallback((option) => {
    if (selectat) return;
    setSelectat(option);
    let isCorrect = option === question.correctAnswer;
    setTimeout(() => {
      onAnswer(option, isCorrect);
      setSelectat(null);
    }, 900);
  }, [selectat, question, onAnswer]);

  function getStatus(option) {
    if (!selectat) return "";
    if (option === question.correctAnswer) return "correct";
    if (option === selectat) return "wrong";
    return "";
  }

  return (
    <div className="questionCard">
      <div className="questionMeta">
        <span className={`difficulty ${question.difficulty}`}>{question.difficulty}</span>
        <span className="category">{question.category}</span>
      </div>
      <h2>{question.question}</h2>
      <div className="answersGrid">
        {question.options.map(option => (
          <AnswerButton
            key={option}
            option={option}
            onClick={handleClick}
            status={getStatus(option)}
          />
        ))}
      </div>
    </div>
  );
});

export default QuestionCard;