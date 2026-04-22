import { memo } from "react";

const AnswerButton = memo(({ option, onClick, status }) => {
  return (
    <button
      className={`answerBtn ${status}`}
      onClick={() => onClick(option)}
      disabled={status !== ""}
    >
      {option}
    </button>
  );
});

export default AnswerButton;