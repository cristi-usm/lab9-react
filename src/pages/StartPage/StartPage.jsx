import { useState } from "react"
import { useQuiz } from "../../hooks/useQuiz"
import timeData from "../../data/time.json"
import categoryData from "../../data/category.json"
import difficultyData from "../../data/difficulty.json"



export default function StartPage(){
    const {state, dispatch} = useQuiz()

    const [formState, setFormState] = useState({
        name: "",
        category: "Toate",
        difficulty: "Toate",
        timeLimit: 30
    })

    function handleSubmit(){

        if(formState.name.trim().length === 0) return

        dispatch({
            type: "START_QUIZ",
            payload: {
                name: formState.name,
                category: formState.category,
                difficulty: formState.difficulty,
                timeLimit: formState.timeLimit
            }
        })

    }

    return(
        <section className="start-page">
            <h1>Quiz Challenge!</h1>
            <form action="" onSubmit={()=>handleSubmit()}>
                <div className="form-group">
                    <label htmlFor="username">Numele tau:</label>
                    <input type="text" id="username" value={formState.name} onChange={(e)=>setFormState({...formState, name: e.target.value})} required />
                </div>
                <div className="form-group">
                    <label htmlFor="category">Alege categoriile:</label>
                    <select name="" id="category" value={formState.category} onChange={(e)=>setFormState({...formState, category: e.target.value})}>
                        <option value={formState.category}>{formState.category}</option>
                        {categoryData.map((c)=>(
                            <option key={c.id} value={c.category}>{c.category}</option>
                        ))}
                    </select>
                </div>
                <div className="form-group">
                    <label htmlFor="difficulty">Alege dificultatea:</label>
                    <select name="" id="difficulty" value={formState.difficulty} onChange={(e)=>setFormState({...formState, difficulty: e.target.value})}>
                        <option value={formState.difficulty}>{formState.difficulty}</option>
                        {difficultyData.map((d)=>(
                            <option key={d.id} value={d.difficulty}>{d.difficulty}</option>
                        ))}
                    </select>
                </div>
                <div className="form_group">
                    <label htmlFor="time">timp limita per intrebare:</label>
                    <select name="" id="time" value={formState.timeLimit} onChange={(e)=>setFormState({...formState, timeLimit: e.target.value})}>
                        <option value={formState.timeLimit}>{formState.timeLimit}</option>
                        {timeData.map((t)=>(
                            <option key={t.id} value={t.sec}>{t.sec}</option>
                        ))}
                    </select>
                </div>
                <button type="submit" className="start-btn">
                    Începe Quiz-ul
                </button>
            </form>
            {state.history.length > 0 && (
      <div className="history-section">
        <h3>Istoric Jocuri</h3>
        <ul>
          {state.history.slice(0, 5).map(game => (
            <li key={game.id}>
               {game.userName}| {game.date} - {game.category}: <strong>{game.score}/{game.totalQuestions}</strong>
            </li>
          ))}
        </ul>
      </div>
    )}
        </section>
    )
}