import { useContext, useMemo } from "react";
import { QuizContext } from "../context/QuizContext";

function ResultPage() {
  const { stare, dispatch } = useContext(QuizContext);

  const procent = useMemo(() => {
    return ((stare.scor / stare.intrebari.length) * 100).toFixed(2);
  }, [stare]);

  return (
    <div className="app">
        <div className="card">
      <h1>Scor: {stare.scor}</h1>
      <h2>{procent}%</h2>
      <p>Max streak: {stare.maxStreak}</p>

      <button onClick={() => dispatch({ tip: "RESET" })}>
        Reincearca
      </button>
    </div>
    </div>
  );
}

export default ResultPage;