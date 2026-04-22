import { useMemo } from "react";

function CategoryBreakdown({ answers }) {
  const stats = useMemo(() => {
    let result = {};
    answers.forEach(ans => {
      if (!result[ans.category]) {
        result[ans.category] = { correct: 0, total: 0 };
      }
      result[ans.category].total++;
      if (ans.isCorrect) result[ans.category].correct++;
    });
    return result;
  }, [answers]);

  return (
    <div className="categoryBreakdown">
      <h3>Pe categorii</h3>
      {Object.entries(stats).map(([cat, val]) => (
        <div key={cat} className="catRow">
          <span>{cat}</span>
          <span>{val.correct} / {val.total}</span>
        </div>
      ))}
    </div>
  );
}

export default CategoryBreakdown;