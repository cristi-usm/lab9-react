import React, { useReducer, useEffect } from "react";
import { QuizContext } from "./QuizContext";

const initialState = {
  user: "",
  questions: [],
  currentIndex: 0,
  answers: [],
  streak: 0,
  history: [],
  phase: "start"
};

function quizReducer(state, action) {
  switch (action.type) {
    case "START_QUIZ":
      return { ...state, ...action.payload, phase: "quiz" };
    case "ANSWER_QUESTION":
      return { ...state, answers: [...state.answers, action.payload] };
    case "NEXT_QUESTION":
      return { ...state, currentIndex: state.currentIndex + 1 };
    case "FINISH":
      return { ...state, phase: "results", history: [...state.history, action.payload] };
    case "RESET":
      return initialState;
    default:
      return state;
  }
}

export function QuizProvider({ children }) {
  const [state, dispatch] = useReducer(quizReducer, initialState);

  useEffect(() => {
    localStorage.setItem("quizState", JSON.stringify(state));
  }, [state]);

  return (
    <QuizContext.Provider value={{ state, dispatch }}>
      {children}
    </QuizContext.Provider>
  );
}