import { useState, useMemo } from "react";

function AnswerReview({ answers, intrebariMap }) {
  const [tab, setTab] = useState("toate");
  const [catFiltru, setCatFiltru] = useState("toate");

  const categorii = useMemo(() => {
    return [...new Set(answers.map(a => a.category))];
  }, [answers]);

  const filtrate = useMemo(() => {
  return answers.filter(ans => {
    let tabOk;
    if (tab === "toate") {
      tabOk = true;
    } else if (tab === "corecte") {
      tabOk = ans.isCorrect === true;
    } else if (tab === "gresite") {
      tabOk = ans.isCorrect === false;
    } else {
      tabOk = true;
    }
    let catOk = catFiltru === "toate" || ans.category === catFiltru;
    return tabOk && catOk;
  });
}, [answers, tab, catFiltru]);

  return (
    <div className="answerReview">
      <h3>Revizuire răspunsuri</h3>

      <div className="tabs">
        {["toate", "corecte", "gresite"].map(t => (
          <button key={t} className={tab === t ? "tab active" : "tab"} onClick={() => setTab(t)}>
            {t}
          </button>
        ))}
      </div>

      <select value={catFiltru} onChange={e => setCatFiltru(e.target.value)}>
        <option value="toate">Toate categoriile</option>
        {categorii.map(c => <option key={c} value={c}>{c}</option>)}
      </select>

      <div className="cardsList">
        {filtrate.map(ans => {
          let q = intrebariMap[ans.questionId];
          if (!q) return null;
          return (
            <div key={ans.questionId} className={`reviewCard ${ans.isCorrect ? "correct" : "wrong"}`}>
              <p className="reviewQuestion">{q.question}</p>
              <p>Răspunsul tău: <strong>{ans.selectedAnswer || "Expirat"}</strong></p>
              {!ans.isCorrect && <p>Corect: <strong>{q.correctAnswer}</strong></p>}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default AnswerReview;