import cinema from "../data/cinema.json"
import geography from "../data/geography.json"
import science from "../data/science.json"
import sport from "../data/sport.json"
import { act, createContext, useContext, useReducer } from "react";

const StateContext = createContext()
const DispatchContext = createContext()

const initialState = {
    name: { value: null, touched: false },
    category: { value: null, touched: false },
    questionsNumber: { value: null, touched: false },
    time: { value: null, timer: null, touched: false },
    started: false,
    questions: []
}

function questionsHelper (name, length) {
    switch (name) {
        case "cinema":
            return cinema.slice(0, length)
        case "geography":
            return geography.slice(0, length)
        case "science":
            return science.slice(0, length)
        case "sport":
            return sport.slice(0, length)
        default:
            return null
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
    }
}

export default function QuizContextProvider ({children}) {
    const [state, dispatch] = useReducer(reducer, initialState)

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