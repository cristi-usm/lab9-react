import "./View.css"
import QuizContextProvider, { useStateContext } from "../context/QuizContext";
import Setup from "./Setup";
import Quiz from "./Quiz";
import Results from "./Results";

export default function View () {

    const { started, questions, questionsNumber } = useStateContext()

    return (
        <div className="view-container">
            { !started && <Setup /> }
            { started && questionsNumber.current < questions.length && <Quiz /> }
            { started && questionsNumber.current >= questions.length && <Results /> }
        </div>
    )
}