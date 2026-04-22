import { memo } from "react";

const StreakCounter = memo(function StreakCounter({ streak }) { {
  if (streak < 2) return null;
  return (
    <div className="streak">
      🔥 {streak} la rând!
    </div>
  );
}});

export default StreakCounter;