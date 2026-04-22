import { useQuiz } from "./context/QuizContext";
import PaginaStart from "./pages/PaginaStart";
import PaginaFormular from "./pages/PaginaFormular";
import PaginaFinala from "./pages/PaginaFinala";

function App() {
  const { state } = useQuiz();

  if (state.phase === "quiz") return <PaginaFormular />;
  if (state.phase === "results") return <PaginaFinala />;
  return <PaginaStart />;
}

export default App;