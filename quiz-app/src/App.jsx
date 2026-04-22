import React, { useContext } from "react";
import { QuizContext } from "./context/QuizContext";
import { ThemeContext } from "./context/ThemeContext";
import StartPage from "./pages/StartPage";
import QuizPage from "./pages/QuizPage";
import ResultsPage from "./pages/ResultsPage";

export default function App() {
  const { state } = useContext(QuizContext);
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <div className={theme === "dark" ? "dark bg-gray-900 text-white min-h-screen" : "light bg-gray-100 text-gray-900 min-h-screen"}>
      <header className="p-4 flex justify-between items-center shadow-md bg-white dark:bg-gray-800">
        <h1 className="text-2xl font-bold">🍽️ Quiz Alimentatie</h1>
        <button
          onClick={toggleTheme}
          className="px-3 py-1 rounded bg-blue-600 text-white hover:bg-blue-700 transition"
        >
          {theme === "dark" ? "Light Mode" : "Dark Mode"}
        </button>
      </header>

      <main className="max-w-2xl mx-auto mt-6 p-6 bg-white dark:bg-gray-800 rounded-lg shadow-lg">
        {state.phase === "start" && <StartPage />}
        {state.phase === "quiz" && <QuizPage />}
        {state.phase === "results" && <ResultsPage />}
      </main>
    </div>
  );
}