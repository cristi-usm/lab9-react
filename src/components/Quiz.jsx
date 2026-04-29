import { useEffect } from "react"
import { Option } from "./Option"
import { useDispatchContext, useStateContext } from "../context/QuizContext"
import "./Quiz.css"

function difficultyHelper (diff) {
    switch (diff) {
        case "easy":
            return "quiz-container-difficulty-easy"
        case "medium":
            return "quiz-container-difficulty-medium"
        case "hard":
            return "quiz-container-difficulty-hard"
    }
}

export default function Quiz () {
    const { streak, time, questions, questionsNumber } = useStateContext()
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
                dispatch({
                    type: "RESET_STREAK",
                    id: i + 1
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
                <div className="quiz-container-info">
                    <p className="quiz-container-category">{questions[i].category}</p>
                    <div className="quiz-container-info-dff-streak">
                        <p className={difficultyHelper(questions[i].difficulty)}>{questions[i].difficulty}</p>
                        <p className={streak > 1 ? "quiz-container-streak" : "hidden"}>x{streak}</p>
                    </div>
                </div>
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