import { memo } from "react"
import { useDispatchContext } from "../context/QuizContext"
import "./Option.css"

export const Option = memo(({option, id, correctAnswer, selectedAnswer}) => {
    const dispatch = useDispatchContext()

    return (
        <div className="question-container">
            <button
            className={
            selectedAnswer === null ? "" : option === correctAnswer ? "question-correct" : "question-wrong"
            }
            onClick={() => dispatch({
                type: "ANSWER_QUESTION",
                id: id,
                answer: option
            })}>{option}</button>
        </div>
    )
})