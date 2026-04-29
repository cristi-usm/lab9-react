import cinema from "../data/cinema.json"
import geography from "../data/geography.json"
import science from "../data/science.json"
import sport from "../data/sport.json"
import { createContext, useContext, useEffect, useReducer } from "react";
import useLocalStorage from "../hooks/useLocalStorage";

const StateContext = createContext()
const DispatchContext = createContext()

const initialState =  {
    name: { value: null, touched: false },
    category: { value: null, touched: false },
    questionsNumber: { value: null, touched: false, current: null },
    time: { value: null, timer: null, touched: false, current: null },
    started: false,
    history: null,
    streak: 0,
    questions: []
}

function shuffle(arr) {
    return [...arr]
        .sort(() => Math.random() - 0.5)
        .map((item, index) => ({ ...item, id: index + 1 }))
}

function questionsHelper(name, length) {
    switch (name) {
        case "all":
            return shuffle([...cinema, ...geography, ...science, ...sport]).slice(0, length)
        case "cinema":
            return shuffle(cinema).slice(0, length)
        case "geography":
            return shuffle(geography).slice(0, length)
        case "science":
            return shuffle(science).slice(0, length)
        case "sport":
            return shuffle(sport).slice(0, length)
        default:
            return null
    }
}

function streakHelper (state, id, answer) {
    const currQuest = state.questions[id-1]
    const prevQuest = state.questions[id-2]

    if (id > 1) {
        if (answer === currQuest.correct_answer &&
            prevQuest.selected_answer === prevQuest.correct_answer) {
            return state.streak + 1
        } else if (answer === null) {
            return 0
        } else {
            return 0
        }
    } else {
        return answer === currQuest.correct_answer ? 1 : 0
    }

}

function reducer (state, action) {
    switch (action.type) {
        case "START_QUIZ":
            return {
                ...state,
                name: {
                    ...state.name,
                    value: action.name
                },
                category: {
                    ...state.category,
                    value: action.category
                },
                questionsNumber: {
                    ...state.questionsNumber,
                    current: 0,
                    value: action.questionsNumber
                },
                time: {
                    ...state.time,
                    current: action.time,
                    value: action.time
                },
                streak: 0,
                started: true,
                questions: questionsHelper(action.category, action.questionsNumber)
            }
        case "TOUCH_FIELD":
            return {
                ...state,
                [action.field]: {
                    ...state[action.field],
                    touched: true
                }
            }
        case "ANSWER_QUESTION":
            return {
                ...state,
                streak: streakHelper(state, action.id, action.answer),
                questions: state.questions.map((question) => {
                    if (question.id === action.id) {
                        return {
                            ...question,
                            selected_answer: action.answer
                        }
                    }
                    return question
                })
            }
        case "VALIDATE_ALL":
            return {
                ...state,   
            }
        case "TIMER": 
            return {
                ...state,
                time: {
                    ...state.time,
                    current: state.time.current--
                }
            }
        case "NEXT_QUESTION":
            return {
                ...state,
                questionsNumber: {
                    ...state.questionsNumber,
                    current: state.questionsNumber.current+1
                },
                time: {
                    ...state.time,
                    current: state.time.value
                }
            }
        case "RESET_STREAK":
            return {
                ...state,
                streak: streakHelper(state, action.id, null)
            }
        case "RESET":
            return {
                ...initialState,
                history: [...state.history || [], state]
            }
        case "FINISH_QUIZ":
            return {
                ...state,
                history: [...state.history || [], state]
            }
    }
}

export default function QuizContextProvider ({children}) {
    const { data, save } = useLocalStorage()
    const [state, dispatch] = useReducer(reducer, data || initialState)

    useEffect(() => {
        save(state)
    }, [state])

    return (
        <StateContext value={state}>
            <DispatchContext value={dispatch}>
                {children}
            </DispatchContext>
        </StateContext>
    )
}

export function useStateContext () {
    return useContext(StateContext)
}

export function useDispatchContext () {
    return useContext(DispatchContext)
}