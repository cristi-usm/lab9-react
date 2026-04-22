import { createContext, useReducer, useEffect } from "react";
import { quizReducer, stareInitiala } from "../reducer/quizReducer";

export const QuizContext = createContext();

export function QuizProvider({ children }) {
  const [stare, dispatch] = useReducer(
    quizReducer,
    JSON.parse(localStorage.getItem("quiz")) || stareInitiala
  );

  useEffect(() => {
    localStorage.setItem("quiz", JSON.stringify(stare));
  }, [stare]);

  return (
    <QuizContext.Provider value={{ stare, dispatch }}>
      {children}
    </QuizContext.Provider>
  );
}