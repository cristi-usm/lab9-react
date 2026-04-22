import { useContext, useEffect, useState } from "react";
import { QuizContext } from "../context/QuizContext";

function QuizPage() {
  const { stare, dispatch } = useContext(QuizContext);

  const intrebare = stare.intrebari[stare.indexCurent];

  const [timp, setTimp] = useState(stare.timpPerIntrebare);

  useEffect(() => {
    setTimp(stare.timpPerIntrebare);
  }, [stare.indexCurent, stare.timpPerIntrebare]);

  useEffect(() => {
    if (stare.finalizat || !intrebare) return;

    const interval = setInterval(() => {
      setTimp((t) => {
        if (t <= 1) {
          dispatch({
            tip: "ANSWER_QUESTION",
            payload: null
          });
          return stare.timpPerIntrebare;
        }
        return t - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [stare.indexCurent, stare.finalizat, dispatch, intrebare, stare.timpPerIntrebare]);

  function raspunde(opt) {
    dispatch({
      tip: "ANSWER_QUESTION",
      payload: opt
    });
  }

  if (!intrebare) return <h2>Se incarca...</h2>;

  return (
    <div className="app">
      <div className="card">

        <h2>{stare.indexCurent + 1} / {stare.intrebari.length}</h2>

        <h3>Timp: {timp}s</h3>

        <p>{intrebare.intrebare}</p>

        {intrebare.optiuni.map((opt, i) => (
          <div key={i} className="option" onClick={() => raspunde(opt)}>
            {opt}
          </div>
        ))}

        {stare.streak >= 2 && (
          <p className="streak">🔥 {stare.streak}</p>
        )}

      </div>
    </div>
  );
}

export default QuizPage;