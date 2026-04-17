
import './App.css'
import { useQuiz } from './context/QuizContext'
import QuizPage from './pages/QuizPage/QuizPage'
import ResultsPage from './pages/ResultsPage/ResultsPage'
import StartPage from './pages/StartPage/StartPage'

function App() {
  const {state} = useQuiz()

  return (
    <>
      <div className="app-container">
        <p>merge</p>
        {state.status === "idle" && <StartPage />}
        {state.status === "active" && <QuizPage />}
        {state.status === "finished" && <ResultsPage />}
      </div>
    </>
     
  )
}

export default App
