import { useContext, useEffect, useState } from 'react';
import { QuizContext, QuizProvider } from './context/QuizContext';
import questions from './assets/questions.json';
import './App.css';

function StartPage({ onStart }) {
  const { setUserName, toggleTheme, theme } = useContext(QuizContext);
  const [name, setName] = useState('');
  const [random, setRandom] = useState(false);
  const [timer, setTimer] = useState(false);

  const handleStart = () => {
    if (!name) return alert("Introdu numele!");
    setUserName(name);
    onStart({ random, timer });
  };

  return (
    <div className="container">
      <h1>Quiz App</h1>
      <input placeholder="Nume" value={name} onChange={(e) => setName(e.target.value)} />
      <br />
      <div className="checkbox-group">
  <label>
    <input type="checkbox" checked={random} onChange={() => setRandom(!random)} />
    Întrebări random
  </label>
  <label>
    <input type="checkbox" checked={timer} onChange={() => setTimer(!timer)} />
    Timer (10s/întrebare)
  </label>
</div>
      <br />
      <button onClick={toggleTheme}>Schimbă tema ({theme})</button>
      <br />
      <button onClick={handleStart}>Start Quiz</button>
    </div>
  );
}

function QuizPage({ options, onFinish, questions }) {
  const { score, setScore } = useContext(QuizContext);
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState('');
  const [timeLeft, setTimeLeft] = useState(options.timer ? 10 : null);
  const [answers, setAnswers] = useState([]);

  useEffect(() => {
    if (options.timer && timeLeft > 0) {
      const timerId = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timerId);
    } else if (options.timer && timeLeft === 0) {
      handleNext();
    }
  }, [timeLeft]);

  const handleNext = () => {
    const isCorrect = selected === questions[index].correct;
    if (isCorrect) setScore(prev => prev + 1);
    setAnswers(prev => [...prev, { question: questions[index].question, selected, correct: questions[index].correct }]);
    setSelected('');
    if (index + 1 < questions.length) {
      setIndex(index + 1);
      if (options.timer) setTimeLeft(10);
    } else {
      onFinish([...answers, { question: questions[index].question, selected, correct: questions[index].correct }]);
    }
  };

  return (
    <div className="container">
      <h2>{questions[index].question}</h2>
      <p>Categorie: {questions[index].category} | Dificultate: {questions[index].difficulty}</p>
      {questions[index].options.map((opt) => (
        <button key={opt} onClick={() => setSelected(opt)} style={{ backgroundColor: selected === opt ? 'rgba(255,255,255,0.2)' : 'transparent' }}>
          {opt}
        </button>
      ))}
      {options.timer && <p>Timp rămas: {timeLeft}s</p>}
      <br />
      <button onClick={handleNext}>Next</button>
    </div>
  );
}

function ResultPage({ answers, onRestart }) {
  const { userName, score, history, saveScore } = useContext(QuizContext);

  useEffect(() => {
    saveScore(userName, score);
  }, []);

  return (
    <div className="container">
      <h1>Rezultate pentru {userName}</h1>
      <p>Scor final: {score}/{answers.length}</p>
      <h2>Detalii:</h2>
      <ul style={{ textAlign: 'left' }}>
        {answers.map((a, idx) => (
          <li key={idx}>
            {a.question} – Ai ales: {a.selected || 'nimic'} – Corect: {a.correct}
          </li>
        ))}
      </ul>
      <h2>Istoric scoruri:</h2>
      <ul style={{ textAlign: 'left' }}>
        {history.map((h, idx) => (
          <li key={idx}>{h.name}: {h.score}</li>
        ))}
      </ul>
      <button onClick={onRestart}>Reset Quiz</button>
    </div>
  );
}

function App() {
  const [stage, setStage] = useState('start');
  const [options, setOptions] = useState({});
  const [answers, setAnswers] = useState([]);
  const [selectedQuestions, setSelectedQuestions] = useState([]);

  const handleStart = (opts) => {
    let selected;
    if (opts.random) {
      selected = [...questions].sort(() => Math.random() - 0.5).slice(0, 10);
    } else {
      selected = questions.slice(0, 10);
    }
    setOptions(opts);
    setSelectedQuestions(selected);
    setStage('quiz');
  };

  const handleFinish = (ans) => {
    setAnswers(ans);
    setStage('result');
  };

  const handleRestart = () => {
    window.location.reload();
  };

  return (
    <QuizProvider>
      {stage === 'start' && <StartPage onStart={handleStart} />}
      {stage === 'quiz' && <QuizPage options={options} onFinish={handleFinish} questions={selectedQuestions} />}
      {stage === 'result' && <ResultPage answers={answers} onRestart={handleRestart} />}
    </QuizProvider>
  );
}

export default App;
