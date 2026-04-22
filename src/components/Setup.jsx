import { useRef, useState } from "react"
import { useDispatchContext } from "../context/QuizContext"
import "./Setup.css"

export default function Setup () {
    const dispatch = useDispatchContext()

    const nameRef = useRef(null)
    const categoryRef = useRef(null)
    const questionNumbersRef = useRef(null)
    const timeRef = useRef(null)

    const [errors, setErrors] = useState({})

    function startHandler () {
        const name = nameRef.current.value.trim()
        const category = categoryRef.current.value
        const questionsNumber = questionNumbersRef.current.value
        const time = timeRef.current.value

        const newErrors = {}
        if (!name) newErrors.name = "Trebuie sa introduci numele tau!"
        if (!category) newErrors.category = "Trebuie sa alegi o categorie!"
        if (!questionsNumber) newErrors.questionsNumber = "Trebuie sa alegi un numar!"
        if (!time) newErrors.time = "Trebuie sa alegi un timp!"

        setErrors(newErrors)
        if (Object.keys(newErrors).length > 0) return

        dispatch({
            type: "START_QUIZ",
            name,
            category,
            questionsNumber: Number(questionsNumber),
            time: Number(time)
        })
    }

    return (
        <div className="setup-container">
            <h1>Quiz!</h1>
            <h2>Testeaza-ti cunostintele!</h2>

            <div className="setup-container-input-label">
                <p>Introdu numele tau</p>
                <input ref={nameRef} placeholder="Numele tau aici..." />
                {errors.name && <p className="input-text-error">{errors.name}</p>}
            </div>

            <div className="setup-container-select-label">
                <p>Selecteaza categoria</p>
                <select ref={categoryRef}>
                    <option value="all">Toate</option>
                    <option value="cinema">Cinema</option>
                    <option value="geography">Geografie</option>
                    <option value="science">Stiinta</option>
                    <option value="sport">Sport</option>
                </select>
                {errors.category && <p className="input-text-error">{errors.category}</p>}
            </div>

            <div className="setup-container-select-label">
                <p>Numar intrebari</p>
                <select ref={questionNumbersRef}>
                    <option value="5">5 intrebari</option>
                    <option value="10">10 intrebari</option>
                    <option value="15">15 intrebari</option>
                </select>
                {errors.questionsNumber && <p className="input-text-error">{errors.questionsNumber}</p>}
            </div>

            <div className="setup-container-select-label">
                <p>Timp per intrebare</p>
                <select ref={timeRef}>
                    <option value="10">10 secunde</option>
                    <option value="15">15 secunde</option>
                    <option value="20">20 secunde</option>
                    <option value="25">25 secunde</option>
                    <option value="30">30 secunde</option>
                </select>
                {errors.time && <p className="input-text-error">{errors.time}</p>}
            </div>

            <button onClick={startHandler}>Incepe Quiz-ul!</button>
        </div>
    )
}