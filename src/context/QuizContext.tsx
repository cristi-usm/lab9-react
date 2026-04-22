import React, { createContext, useContext, useReducer, useEffect, ReactNode } from 'react';

export interface Question {
  id: number;
  question: string;
  options: string[];
  answer: string;
  category: string;
  difficulty: string;
}

export interface QuizState {
  username: string;
  status: 'idle' | 'active' | 'finished';
  questions: Question[];
  currentQuestionIndex: number;
  answers: { questionId: number; selectedAnswer: string; isCorrect: boolean }[];
  streak: number;
  maxStreak: number;
  config: {
    category: string;
    numQuestions: number;
    timeLimit: number | null;
  };
}

type QuizAction =
  | { type: 'START_QUIZ'; payload: { username: string; questions: Question[]; config: QuizState['config'] } }
  | { type: 'ANSWER_QUESTION'; payload: { questionId: number; selectedAnswer: string; isCorrect: boolean } }
  | { type: 'RESET' }
  | { type: 'RESTORE'; payload: QuizState };

const initialState: QuizState = {
  username: '',
  status: 'idle',
  questions: [],
  currentQuestionIndex: 0,
  answers: [],
  streak: 0,
  maxStreak: 0,
  config: {
    category: 'All',
    numQuestions: 5,
    timeLimit: null,
  },
};

const quizReducer = (state: QuizState, action: QuizAction): QuizState => {
  switch (action.type) {
    case 'START_QUIZ':
      return {
        ...state,
        status: 'active',
        username: action.payload.username,
        questions: action.payload.questions,
        config: action.payload.config,
        currentQuestionIndex: 0,
        answers: [],
        streak: 0,
        maxStreak: 0,
      };
    case 'ANSWER_QUESTION': {
      const isCorrect = action.payload.isCorrect;
      const newStreak = isCorrect ? state.streak + 1 : 0;
      const newMaxStreak = Math.max(state.maxStreak, newStreak);
      const isLastQuestion = state.currentQuestionIndex === state.questions.length - 1;

      return {
        ...state,
        answers: [...state.answers, action.payload],
        streak: newStreak,
        maxStreak: newMaxStreak,
        currentQuestionIndex: isLastQuestion ? state.currentQuestionIndex : state.currentQuestionIndex + 1,
        status: isLastQuestion ? 'finished' : 'active',
      };
    }
    case 'RESET':
      localStorage.removeItem('quiz_session');
      return initialState;
    case 'RESTORE':
      return action.payload;
    default:
      return state;
  }
};

const QuizContext = createContext<{ state: QuizState; dispatch: React.Dispatch<QuizAction> } | undefined>(undefined);

export const QuizProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(quizReducer, initialState, () => {
    const saved = localStorage.getItem('quiz_session');
    return saved ? JSON.parse(saved) : initialState;
  });

  useEffect(() => {
    if (state.status !== 'idle') {
      localStorage.setItem('quiz_session', JSON.stringify(state));
    } else {
      localStorage.removeItem('quiz_session');
    }
  }, [state]);

  return (
    <QuizContext.Provider value={{ state, dispatch }}>
      {children}
    </QuizContext.Provider>
  );
};

export const useQuiz = () => {
  const context = useContext(QuizContext);
  if (!context) throw new Error('useQuiz must be used within a QuizProvider');
  return context;
};
