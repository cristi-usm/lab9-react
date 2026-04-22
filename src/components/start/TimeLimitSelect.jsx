import { memo } from "react";

const TimeLimitSelect = memo(({ value, onChange }) => {
  const optiuni = [
    { value: 0,  label: "Nelimitat" },
    { value: 10, label: "10 secunde" },
    { value: 20, label: "20 secunde" },
    { value: 30, label: "30 secunde" },
  ];

  return (
    <div className="inputGroup">
      <label>Timp per întrebare</label>
      <select value={value} onChange={e => onChange(Number(e.target.value))}>
        {optiuni.map(opt => (
          <option key={opt.value} value={opt.value}>{opt.label}</option>
        ))}
      </select>
    </div>
  );
});

export default TimeLimitSelect;
