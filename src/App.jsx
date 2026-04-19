
import './App.css'
import { useQuiz } from "./hooks/useQuiz"
import QuizPage from './pages/QuizPage/QuizPage'
import ResultsPage from './pages/ResultsPage/ResultsPage'
import StartPage from './pages/StartPage/StartPage'
import { ThemeToggle } from './components/ThemeToggle'

function App() {
  const {state} = useQuiz()

  return (
    <>
     <div className="min-vh-100 transition-all">
      <ThemeToggle />
      
      <main className="container pb-5">
        {state.status === "idle" && <StartPage />}
        {state.status === "active" && <QuizPage />}
        {state.status === "finished" && <ResultsPage />}
      </main>
    </div>
    </>
     
  )
}

export default App
