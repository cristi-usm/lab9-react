import React from 'react';
import { QuizProvider, useQuiz } from './context/QuizContext';
import { ThemeProvider } from './context/ThemeContext';
import StartPage from './components/StartPage';
import QuizPage from './components/QuizPage';
import ResultsPage from './components/ResultsPage';
import ThemeToggle from './components/ThemeToggle';
import './App.css';

const QuizContainer: React.FC = () => {
  const { state } = useQuiz();

  return (
    <div className="max-w-3xl mx-auto p-5">
      <header className="flex justify-end mb-5">
        <ThemeToggle />
      </header>
      <main>
        {state.status === 'idle' && <StartPage />}
        {state.status === 'active' && <QuizPage />}
        {state.status === 'finished' && <ResultsPage />}
      </main>
    </div>
  );
};

function App() {
  return (
    <ThemeProvider>
      <QuizProvider>
        <QuizContainer />
      </QuizProvider>
    </ThemeProvider>
  );
}

export default App;
