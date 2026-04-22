import { memo } from "react";

const QuestionCountSelect = memo(({ value, onChange, max, categorySelected }) => {
  let optiuni = [];

  if (categorySelected) {
    optiuni = [5, 10, 15].filter(n => n <= max);
  } else {
   
    optiuni = [];
    for (let i = 10; i < max; i += 10) {
      optiuni.push(i);
    }
    optiuni.push(max);
  }

  return (
    <div className="inputGroup">
      <label>Număr de întrebări</label>
      <select value={value} onChange={e => onChange(Number(e.target.value))}>
        {optiuni.map(n => (
          <option key={n} value={n}>
            {n === max ? `Toate (${n})` : n}
          </option>
        ))}
      </select>
    </div>
  );
});

export default QuestionCountSelect;
