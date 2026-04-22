import { useContext, useState } from "react";
import { QuizContext } from "../context/QuizContext";
import intrebari from "../data/intrebari.json";

function StartPage() {
  const { dispatch } = useContext(QuizContext);

  const [nume, setNume] = useState("");
  const [categorie, setCategorie] = useState("Toate");
  const [timp, setTimp] = useState(10);

  function startQuiz() {
    if (!nume) return alert("Introdu nume!");

    let filtrate =
      categorie === "Toate"
        ? intrebari
        : intrebari.filter(i => i.categorie === categorie);

    dispatch({
      tip: "START_QUIZ",
      payload: {
        utilizator: nume,
        intrebari: filtrate,
        timp: timp
      }
    });
  }

  return (
    <div className="app">
      <div className="card">

        <h2>Quiz Setup</h2>

        <input
          placeholder="Nume"
          value={nume}
          onChange={(e) => setNume(e.target.value)}
        />

        <select onChange={(e) => setCategorie(e.target.value)}>
          <option>Toate</option>
          <option>Pop</option>
          <option>Rap</option>
          <option>Rock</option>
        </select>

        <select
          value={timp}
          onChange={(e) => setTimp(Number(e.target.value))}
        >
          <option value={5}>5 sec</option>
          <option value={10}>10 sec</option>
          <option value={15}>15 sec</option>
          <option value={20}>20 sec</option>
          <option value={30}>30 sec</option>
        </select>

        <button onClick={startQuiz}>Start</button>

      </div>
    </div>
  );
}

export default StartPage;