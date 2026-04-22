import { useEffect } from "react";
import useTimer from "../../hooks/useTimer";

function TimerBar({ timeLimit, onExpire, questionIndex }) {
  const { timeLeft, start, reset } = useTimer(timeLimit, onExpire);

  useEffect(() => {
    if (timeLimit === 0) return;
    reset();
    setTimeout(() => start(), 50);
  }, [questionIndex, reset, start, timeLimit]);

  if (timeLimit === 0) return null;

  let procent = (timeLeft / timeLimit) * 100;

  return (
    <div className="timerContainer">
      <span>{timeLeft}s</span>
      <div className="timerBar">
        <div className="timerFill" style={{ width: `${procent}%` }} />
      </div>
    </div>
  );
}

export default TimerBar;
