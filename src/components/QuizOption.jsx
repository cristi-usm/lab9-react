import { memo } from "react";

export const QuizOption = memo(function QuizOption({ 
  option, 
  handleAnswer, 
  showFeedback, 
  isCorrect, 
  isSelected 
}) {
  let buttonStyle = "btn-outline-primary";
  
  if (showFeedback) {
    if (isCorrect) buttonStyle = "btn-success";
    else if (isSelected) buttonStyle = "btn-danger";
    else buttonStyle = "btn-outline-secondary opacity-50";
  }

  return (
    <div className="col-md-6">
      <button
        onClick={() => handleAnswer(option)}
        className={`option-btn btn btn-lg w-100 py-3 fw-semibold shadow-sm transition-all ${buttonStyle}`}
        disabled={showFeedback}
      >
        {option}
      </button>
    </div>
  );
});