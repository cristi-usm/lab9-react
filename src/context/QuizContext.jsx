import { createContext, useReducer, useEffect, useContext } from "react";

const QuizContext = createContext();

const initialState = {
  phase: "start",
  username: "",
  category: "toate",
  questionCount: 10,
  timeLimit: 0,
  questions: [],
  currentIndex: 0,
  answers: [],
  streak: 0,
  maxStreak: 0,
  score: 0,
  history: [],
};

function quizReducer(state, action) {
  switch (action.type) {

    case "START_QUIZ": {
      const { username, category, questionCount, timeLimit, questions } = action.payload;
      return {
        ...state,
        phase: "quiz",
        username,
        category,
        questionCount,
        timeLimit,
        questions,
        currentIndex: 0,
        answers: [],
        streak: 0,
        maxStreak: 0,
        score: 0,
      };
    }

    case "ANSWER_QUESTION": {
      const { questionId, selectedAnswer, isCorrect, category, difficulty } = action.payload;
      let newStreak = isCorrect ? state.streak + 1 : 0;
      let newMaxStreak = Math.max(state.maxStreak, newStreak);
      let newScore = isCorrect ? state.score + 1 : state.score;
      let newAnswers = [...state.answers, { questionId, selectedAnswer, isCorrect, category, difficulty }];
      let isLast = state.currentIndex === state.questions.length - 1;

      if (isLast) {
        let newEntry = {
          username: state.username,
          score: newScore,
          total: state.questions.length,
          category: state.category,
          maxStreak: newMaxStreak,
          date: new Date().toLocaleDateString("ro-RO")
        };
        return {
          ...state,
          answers: newAnswers,
          streak: newStreak,
          maxStreak: newMaxStreak,
          score: newScore,
          phase: "results",
          history: [...state.history, newEntry],
        };
      }

      return {
        ...state,
        answers: newAnswers,
        streak: newStreak,
        maxStreak: newMaxStreak,
        score: newScore,
        currentIndex: state.currentIndex + 1,
      };
    }

    case "RESET":
      return { ...initialState, history: state.history };

    default:
      return state;
  }
}

function getInitialState() {
  try {
    let saved = localStorage.getItem("quizState");
    if (saved) return { ...initialState, ...JSON.parse(saved) };
  } catch (e) {
    return { ...initialState };
  }
  return { ...initialState };
}

function QuizProvider({ children }) {
  const [state, dispatch] = useReducer(quizReducer, null, getInitialState);

  useEffect(() => {
    if (state.phase === "start") {
      localStorage.setItem("quizState", JSON.stringify({ history: state.history }));
    } else {
      localStorage.setItem("quizState", JSON.stringify(state));
    }
  }, [state]);

  return (
    <QuizContext.Provider value={{ state, dispatch }}>
      {children}
    </QuizContext.Provider>
  );
}

function useQuiz() {
  const context = useContext(QuizContext);
  if (!context) throw new Error("content nedisponibil");
  return context;
}

export  { QuizProvider, QuizContext, useQuiz };