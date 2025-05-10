import { createContext, useState } from 'react';

export const QuizContext = createContext();

export const QuizProvider = ({ children }) => {
  const [theme, setTheme] = useState('light');
  const [userName, setUserName] = useState('');
  const [score, setScore] = useState(0);
  const [history, setHistory] = useState(() => {
    const saved = localStorage.getItem('history');
    return saved ? JSON.parse(saved) : [];
  });

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    document.body.className = newTheme;
    setTheme(newTheme);
  };

  const saveScore = (name, score) => {
    const newHistory = [...history, { name, score }];
    setHistory(newHistory);
    localStorage.setItem('history', JSON.stringify(newHistory));
  };

  return (
    <QuizContext.Provider value={{ theme, toggleTheme, userName, setUserName, score, setScore, history, saveScore }}>
      {children}
    </QuizContext.Provider>
  );
};
