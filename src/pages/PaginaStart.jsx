import { useState, useMemo } from "react";
import { useQuiz } from "../context/QuizContext";
import { useTheme } from "../context/ThemeContext";
import data from "../data/Intrebari.json";
import UsernameInput from "../components/start/UsernameInput";
import CategorySelect from "../components/start/CategorySelect";
import QuestionCountSelect from "../components/start/QuestionCountSelect";
import TimeLimitSelect from "../components/start/TimeLimitSelect";

function PaginaStart() {
  const { dispatch } = useQuiz();
  const { theme, toggleTheme } = useTheme();
  const [username, setUsername] = useState("");
  const [category, setCategory] = useState("toate");
  const [nrIntrebari, setNrIntrebari] = useState(10);
  const [timp, setTimp] = useState(0);
  const [eroare, setEroare] = useState("");

  const intrebari = useMemo(() => {
    if (category === "toate") {
      return data.categories.flatMap(cat =>
        cat.questions.map(q => ({ ...q, category: cat.id }))
      );
    }
    let cat = data.categories.find(c => c.id === category);
    return cat ? cat.questions.map(q => ({ ...q, category: cat.id })) : [];
  }, [category]);

  function handleStart() {
    if (!username.trim()) {
      setEroare("Introdu un nume!");
      return;
    }
    setEroare("");
    let shuffled = [...intrebari].sort(() => Math.random() - 0.5).slice(0, nrIntrebari);
    dispatch({
      type: "START_QUIZ",
      payload: { username, category, questionCount: nrIntrebari, timeLimit: timp, questions: shuffled }
    });
  }

  return (
    <div className="startPage">
      <button className="themeToggle" onClick={toggleTheme}>
        {theme === "light" ? "🌙" : "☀️"}
      </button>
      <div className="startCard">
        <h1>Entertainment Quiz</h1>
        <UsernameInput value={username} onChange={setUsername} error={eroare} />
        <CategorySelect categories={data.categories} value={category} onChange={setCategory} />
        <QuestionCountSelect
          value={nrIntrebari}
          onChange={setNrIntrebari}
          max={intrebari.length}
          categorySelected={category !== "toate"}
        />
        <TimeLimitSelect value={timp} onChange={setTimp} />
        <button className="startBtn" onClick={handleStart}>Start </button>
      </div>
    </div>
  );
}

export default PaginaStart;