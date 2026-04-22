import React, { useState, useMemo, useCallback } from 'react';
import { useQuiz } from '../context/QuizContext';
import allQuestions from '../data/questions.json';

const StartPage: React.FC = () => {
  const { dispatch } = useQuiz();
  const [username, setUsername] = useState('');
  const [category, setCategory] = useState('All');
  const [numQuestions, setNumQuestions] = useState(5);
  const [timeLimit, setTimeLimit] = useState<number | null>(null);

  const categories = useMemo(() => {
    const cats = Array.from(new Set(allQuestions.map((q) => q.category)));
    return ['All', ...cats];
  }, []);

  const availableQuestionsCount = useMemo(() => {
    if (category === 'All') return allQuestions.length;
    return allQuestions.filter((q) => q.category === category).length;
  }, [category]);

  const questionOptions = useMemo(() => {
    const options = [5, 10, 15, 20];
    const filtered = options.filter(n => n <= availableQuestionsCount);
    if (!filtered.includes(availableQuestionsCount)) {
      filtered.push(availableQuestionsCount);
    }
    return filtered;
  }, [availableQuestionsCount]);

  const handleStart = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim()) return;

    let filteredQuestions = category === 'All' 
      ? [...allQuestions] 
      : allQuestions.filter(q => q.category === category);
    
    // Shuffle and pick
    filteredQuestions = filteredQuestions.sort(() => Math.random() - 0.5).slice(0, numQuestions);

    dispatch({
      type: 'START_QUIZ',
      payload: {
        username,
        questions: filteredQuestions,
        config: { category, numQuestions, timeLimit }
      }
    });
  }, [username, category, numQuestions, timeLimit, dispatch]);

  return (
    <div className="bg-card-bg p-8 rounded-lg shadow-md">
      <h1 className="text-3xl font-bold mb-6 text-center">Quiz App</h1>
      <form onSubmit={handleStart}>
        <div className="mb-4">
          <label className="block mb-2 font-semibold">Username:</label>
          <input 
            type="text" 
            className="w-full p-2 border border-border rounded bg-bg text-text focus:outline-none focus:ring-2 focus:ring-primary"
            value={username} 
            onChange={(e) => setUsername(e.target.value)} 
            required 
            placeholder="Enter your name"
          />
        </div>

        <div className="mb-4">
          <label className="block mb-2 font-semibold">Category:</label>
          <select 
            className="w-full p-2 border border-border rounded bg-bg text-text focus:outline-none focus:ring-2 focus:ring-primary"
            value={category} 
            onChange={(e) => {
              setCategory(e.target.value);
              setNumQuestions(5); // Reset num questions when category changes
            }}
          >
            {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
          </select>
        </div>

        <div className="mb-4">
          <label className="block mb-2 font-semibold">Number of Questions:</label>
          <select 
            className="w-full p-2 border border-border rounded bg-bg text-text focus:outline-none focus:ring-2 focus:ring-primary"
            value={numQuestions} 
            onChange={(e) => setNumQuestions(Number(e.target.value))}
          >
            {questionOptions.map(n => <option key={n} value={n}>{n}</option>)}
          </select>
        </div>

        <div className="mb-6">
          <label className="block mb-2 font-semibold">Time Limit per Question:</label>
          <select 
            className="w-full p-2 border border-border rounded bg-bg text-text focus:outline-none focus:ring-2 focus:ring-primary"
            value={timeLimit ?? 'null'} 
            onChange={(e) => setTimeLimit(e.target.value === 'null' ? null : Number(e.target.value))}
          >
            <option value="null">Unlimited</option>
            <option value="10">10s</option>
            <option value="15">15s</option>
            <option value="20">20s</option>
            <option value="30">30s</option>
          </select>
        </div>

        <button 
          type="submit" 
          className="w-full bg-primary text-white py-3 rounded-lg font-bold hover:opacity-90 disabled:bg-secondary disabled:cursor-not-allowed transition-all"
          disabled={!username.trim()}
        >
          Start Quiz
        </button>
      </form>
    </div>
  );
};

export default React.memo(StartPage);
