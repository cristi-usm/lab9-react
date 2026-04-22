import "./View.css"
import QuizContextProvider, { useStateContext } from "../context/QuizContext";
import Setup from "./Setup";
import Quiz from "./Quiz";

export default function View () {

    const { started } = useStateContext()

    return (
        <div className="view-container">
            { !started && <Setup /> }
            { started && <Quiz /> }
        </div>
    )
}