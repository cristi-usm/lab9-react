import { memo } from "react";

const ScoreCard = memo(function ScoreCard({ score, total, maxStreak }) {
  let procent = Math.round((score / total) * 100);

  return (
    <div className="scoreCard">
      <h2>Bună treabă! 🎉</h2>
      <div className="scoreLarge">{score} / {total}</div>
      <div className="procent">{procent}%</div>
      <div className="maxStreak">🔥 Streak maxim: {maxStreak}</div>
    </div>
  );
});

export default ScoreCard;
