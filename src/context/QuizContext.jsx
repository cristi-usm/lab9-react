import cinema from "../data/cinema.json"
import geography from "../data/geography.json"
import science from "../data/science.json"
import sport from "../data/sport.json"
import { createContext, useContext, useReducer } from "react";

const StateContext = createContext()
const DispatchContext = createContext()

const initialState = {
    name: { value: null, touched: false },
    category: { value: null, touched: false },
    questionsNumber: { value: null, touched: false },
    time: { value: null, touched: false },
    questions: []
}

function questionsHelper (name) {
    switch (name) {
        case "cinema":
            return cinema
        case "geography":
            return geography
        case "science":
            return science
        case "sport":
            return sport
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
                    value: action.name
                },
                category: {
                    value: action.category
                },
                questionsNumber: {
                    value: action.questions
                },
                time: {
                    value: action.time
                },
                questions: questionsHelper(action.category)
            }
        case "TOUCH_FIELD":
            return {
                ...state,
                [action.field]: {
                    touched: true
                }
            }
        case "VALIDATE_ALL":
            return {
                ...state,
                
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