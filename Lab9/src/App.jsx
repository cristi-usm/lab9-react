import { useContext } from "react";
import { QuizContext } from "./context/QuizContext";

import StartPage from "./components/StartPage";
import QuizPage from "./components/QuizPage";
import ResultPage from "./components/ResultPage";

function App() {
  const { stare } = useContext(QuizContext);

  if (!stare?.utilizator) return <StartPage />;
  if (stare?.finalizat) return <ResultPage />;

  return <QuizPage />;
}

export default App;