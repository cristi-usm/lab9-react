import { useEffect } from "react"
import { useDispatchContext, useStateContext } from "../context/QuizContext"
import Option from "./Option"
import "./Quiz.css"

export default function Quiz () {
    const {  time, questions, questionsNumber, category } = useStateContext()
    const dispatch = useDispatchContext()
    const i = questionsNumber.current
    console.log(questions)

    useEffect(() => {

        if (questions[i].selected_answer) {
            setTimeout(() => {
                dispatch({
                    type: "NEXT_QUESTION",
                })
            }, 500)
        }

        if (time.current > 0) {
            if (questions[i].selected_answer === null) {
                setTimeout(() => {
                    dispatch({
                        type: "TIMER",
                    })
                }, 1000)
            }
        } else {
            if (questions[i].selected_answer === null) {
                dispatch({
                    type: "ANSWER_QUESTION",
                    id: i + 1,
                    answer: questions[i].correct_answer
                })
                setTimeout(() => {
                    dispatch({
                        type: "NEXT_QUESTION"
                    })
                }, 500)
            }
        }

    }, [time.current])

    return (
        <div className="quiz-container">
            <div className="quiz-container-details">
                <p>Intrebarea {i+1}/{questions.length}</p>
                <p>{time.current}s</p>
            </div>
            <div className="quiz-container-question">
                <p className="quiz-container-category">{category.value}</p>
                <p className="quiz-question-text">{questions[i].question}</p>
                <div className="quiz-container-options">
                    {questions[i].options.map((opt) => {
                        return <Option id={i+1} option={opt} correctAnswer={questions[i].correct_answer} selectedAnswer={questions[i].selected_answer}/>
                    })}
                </div>
            </div>
        </div>
    )
}