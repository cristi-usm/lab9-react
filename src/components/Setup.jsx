import { useRef } from "react"
import { useDispatchContext, useStateContext } from "../context/QuizContext"
import "./Setup.css"

export default function Setup () {

    const { name, category, questionsNumber, time, _questions } = useStateContext()
    const dispatch = useDispatchContext()

    const nameRef = useRef(null)
    const categoryRef = useRef(null)
    const questionNumbersRef = useRef(null)
    const timeRef = useRef(null)

    function startHandler () {
        dispatch({
            type: "START_QUIZ",
            name: nameRef.current.value,
            category: categoryRef.current.value,
            questionsNumber: Number(questionNumbersRef.current.value),
            time: Number(timeRef.current.value)
        })
    }

    return (
        <div className="setup-container">
            <h1>Quiz!</h1>
            <h2>Testeaza-ti cunostintele!</h2>

            <div className="setup-container-input-label">
                <p>Introdu numele tau</p>
                <input ref={nameRef} placeholder="Numele tau aici..."
                onBlur={() => dispatch({
                    type: "TOUCH_FIELD",
                    field: "name"
                })}></input>
                <p className={(name.value === null || name.value === "") && name.touched ? "input-text-error" : "hidden"}>Trebuie sa introduci numele tau aici!</p>
            </div>
            <div className="setup-container-select-label">
                <p>Selecteaza categoria</p>
                <select ref={categoryRef} onBlur={() => dispatch({
                    type: "TOUCH_FIELD",
                    field: "category"
                })}>
                    <option value="all">Toate</option>
                    <option value="cinema">Cinema</option>
                    <option value="geography">Geografie</option>
                    <option value="science">Stiinta</option>
                    <option value="sport">Sport</option>
                </select>
                <p className={category.value === null && category.touched ? "input-text-error" : "hidden"}>Trebuie sa alegi o categorie aici!</p>
            </div>
            <div className="setup-container-select-label">
                <p>Numar intrebari</p>
                <select ref={questionNumbersRef} onBlur={() => dispatch({
                    type: "TOUCH_FIELD",
                    field: "questionsNumber"
                })}>
                    <option value="5">5 intrebari</option>
                    <option value="10">10 intrebari</option>
                    <option value="15">15 intrebari</option>
                </select>
                <p className={questionsNumber.value === null && questionsNumber.touched ? "input-text-error" : "hidden"}>Trebuie sa alegi un numar aici!</p>
            </div>
            <div className="setup-container-select-label">
                <p>Timp per intrebare</p>
                <select ref={timeRef} onBlur={() => dispatch({
                    type: "TOUCH_FIELD",
                    field: "time"
                })}>
                    <option value="10">10 secunde</option>
                    <option value="15">15 secunde</option>
                    <option value="20">20 secunde</option>
                    <option value="25">25 secunde</option>
                    <option value="30">30 secunde</option>
                </select>
                <p className={time.value === null && time.touched ? "input-text-error" : "hidden"}>Trebuie sa alegi un timp aici!</p>
            </div>
            <button onClick={() => startHandler()}>Incepe Quiz-ul!</button>
        </div>
    )
}