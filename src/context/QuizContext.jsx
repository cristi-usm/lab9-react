import { useReducer, useEffect, useMemo, memo } from "react";
import questionsData from "../data/questions.json";
import { QuizContext } from "./CreateQuizContext";

const getSavedState = () => {
    const saved = localStorage.getItem("quiz_state");
    try {
        return saved ? JSON.parse(saved) : null;
    } catch (e) {
        return e;
    }
};

const initialState = {
    status: "idle",
    questions: [],
    currentQuestionIndex: 0,
    userAnswers: [],
    userName: "",
    score: 0,
    streak: 0,
    maxStreak: 0,
    settings: {
        category: "Toate",
        difficulty: "Toate",
        timeLimit: 30
    },
    history: JSON.parse(localStorage.getItem("quiz_history")) || []
};

function reducer(state, action) {
    switch (action.type) {
        case "START_QUIZ": {
            const { name, category, difficulty, timeLimit } = action.payload;
            let filteredQuestions = questionsData.questions;

            if (category !== "Toate") {
                filteredQuestions = filteredQuestions.filter((q) => q.category === category);
            }

            if (difficulty !== "Toate") {
                filteredQuestions = filteredQuestions.filter((q) => q.difficulty === difficulty);
            }

            const shuffled = [...filteredQuestions].sort(() => Math.random() - 0.5);

            return {
                ...initialState,
                status: "active",
                userName: name,
                questions: shuffled,
                history: state.history, // Păstrăm istoricul actual
                settings: {
                    category,
                    difficulty,
                    timeLimit: Number(timeLimit)
                }
            };
        }

        case "ANSWER_QUESTION": {
            const isCorrect = action.payload.answer == action.payload.correctAnswer;
            const newStreak = isCorrect ? state.streak + 1 : 0;

            return {
                ...state,
                score: isCorrect ? state.score + 1 : state.score,
                streak: newStreak,
                maxStreak: Math.max(state.maxStreak, newStreak),
                userAnswers: [...state.userAnswers, action.payload],
                status: state.currentQuestionIndex + 1 === state.questions.length ? "finished" : state.status,
                currentQuestionIndex: state.currentQuestionIndex + 1
            };
        }

        case "RESET":
            localStorage.removeItem("quiz_state");
            return { 
                ...initialState, 
                history: JSON.parse(localStorage.getItem("quiz_history")) || [] 
            };

        case "UPDATE_HISTORY":
            return {
                ...state,
                history: action.payload
            };

        default:
            throw new Error("Actiune necunoscuta");
    }
}

export const QuizProvider = memo(function QuizProvider({ children }) {
    const [state, dispatch] = useReducer(reducer, getSavedState() || initialState);

    useEffect(() => {
        if (state.status === "active") {
            localStorage.setItem("quiz_state", JSON.stringify(state));
        } else if (state.status === "finished") {
            localStorage.removeItem("quiz_state");
        }
    }, [state]);

    useEffect(() => {
        if (state.status === "finished" && state.questions && state.questions.length > 0) {
            const sessionData = {
                id: Date.now(),
                date: new Date().toLocaleString(),
                userName: state.userName,
                score: state.score,
                maxStreak: state.maxStreak,
                totalQuestions: state.questions.length,
                category: state.settings.category
            };

            const existingHistory = JSON.parse(localStorage.getItem("quiz_history")) || [];
            const updatedHistory = [sessionData, ...existingHistory];

            localStorage.setItem("quiz_history", JSON.stringify(updatedHistory));
            dispatch({ type: "UPDATE_HISTORY", payload: updatedHistory });
        }
    }, [state.status, state.questions, state.score, state.settings.category, state.userName, state.maxStreak]);

    const contextValue = useMemo(() => ({
        state,
        dispatch
    }), [state]);

    return (
        <QuizContext.Provider value={contextValue}>
            {children}
        </QuizContext.Provider>
    );
});