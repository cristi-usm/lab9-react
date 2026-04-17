import { createContext, useReducer } from "react"
import questionsData from "../data/questions.json";

export const QuizContext = createContext()

const initalState = {
    status: "idle", //idle - pagina start, active - rezolvarea testuluiu, finished - pagina cu score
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
    }
}

function reducer (state, action){
    switch(action.type){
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
        ...initalState, 
        status: "active",
        userName: name,
        questions: shuffled,
        settings: {
            ...state.settings,
            category,
            difficulty, 
            timeLimit: Number(timeLimit)
        }
    };
}

        case "ANSWER_QUESTION": {
            const isCorrect = action.payload.answer == action.payload.correctAnswer 
            const newStreak = isCorrect ? state.streak + 1 : 0

            return {
                ...state,
                score: isCorrect ? state.score + 1: state.score,
                streak: newStreak,
                maxStreak: Math.max(state.maxStreak, newStreak),
                userAnswers: [...state.userAnswers, action.payload],
                status: state.currentQuestionIndex + 1 === state.questions.length ? "finished" : state.status,
                currentQuestionIndex: state.currentQuestionIndex + 1
            }
        }
        case "RESET": return initalState
        default: throw new Error("Actiune necusnoscuta")
    }
}


export function QuizProvider({children}){
    const [state, dispatch] = useReducer(reducer, initalState)

    return(
        <QuizContext.Provider value = {{state, dispatch}}>
            {children}
        </QuizContext.Provider>
    )
}

