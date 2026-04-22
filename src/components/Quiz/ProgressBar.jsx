import { memo } from "react";

const ProgressBar = memo(function ProgressBar({ current, total }) {
  let procent = ((current) / total) * 100;
  return (
    <div className="progress-container">
      <span>Întrebarea {current} din {total}</span>
      <div className="progressBar">
        <div className="progressFill" style={{ width: `${procent}%` }} />
      </div>
    </div>
  );
});

export default ProgressBar;
