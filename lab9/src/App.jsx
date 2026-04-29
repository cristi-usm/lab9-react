import { ThemeProvider } from './context/ThemeContext';
import { QuizProvider, useQuiz } from './context/QuizContext';
import StartPage from './components/StartPage';
import QuizPage from './components/QuizPage';
import ResultsPage from './components/ResultsPage';

function AppContent() {
  const { state } = useQuiz();

  if (state.phase === 'quiz') return <QuizPage />;
  if (state.phase === 'results') return <ResultsPage />;
  return <StartPage />;
}

export default function App() {
  return (
    <ThemeProvider>
      <QuizProvider>
        <AppContent />
      </QuizProvider>
    </ThemeProvider>
  );
}
