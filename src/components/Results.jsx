import { useMemo, useState } from "react"
import { useDispatchContext, useStateContext } from "../context/QuizContext"
import "./Results.css"

export default function Results() {
    const { name, questions, history } = useStateContext()
    const dispatch = useDispatchContext()

    const [filter, setFilter] = useState("all")
    const [catFilter, setCatFilter] = useState("all")

    const correct = useMemo(() => {
        return questions.filter(q => q.selected_answer === q.correct_answer).length
    }, [questions])

    const total = questions.length
    const pct = Math.round((correct / total) * 100)

    const byCategory = {}

    questions.forEach(q => {
        const cat = q.category || "general"
        if (!byCategory[cat]) byCategory[cat] = { correct: 0, total: 0 }
        byCategory[cat].total++
        if (q.selected_answer === q.correct_answer) byCategory[cat].correct++
    })

    const categories = Object.keys(byCategory)

    const filtered = useMemo(() => {
        return questions.filter(q => {
            const matchFilter =
                filter === "all" ? true :
                filter === "correct" ? q.selected_answer === q.correct_answer :
                q.selected_answer !== q.correct_answer

            const matchCat =
                catFilter === "all" ? true :
                (q.category || "general") === catFilter

            return matchFilter && matchCat
        })
    }, [questions, filter, catFilter])

    return (
        <div className="results-container">

            <div className="results-header">
                <p className="results-label">Rezultate</p>
                <h1 className="results-title">
                    {pct >= 80 ? "Felicitări" : pct >= 50 ? "Bună treabă" : "Mai încearcă"}, <span>{name.value}!</span>
                </h1>
            </div>

            <div className="results-score-block">
                <div className="results-score-main">
                    <span className="results-score-number">{correct}/{total}</span>
                    <span className="results-score-pct">{pct}%</span>
                </div>
                <div className="results-score-bar">
                    <div className="results-score-bar-fill" style={{ width: `${pct}%` }} />
                </div>
            </div>

            {categories.length > 0 && (
                <div className="results-section">
                    <p className="results-section-title">Pe categorii</p>
                    {categories.map(cat => (
                        <div className="results-category-row" key={cat}>
                            <span className="results-category-name">{cat}</span>
                            <div className="results-category-bar">
                                <div
                                    className="results-category-bar-fill"
                                    style={{ width: `${Math.round((byCategory[cat].correct / byCategory[cat].total) * 100)}%` }}
                                />
                            </div>
                            <span className="results-category-score">
                                {byCategory[cat].correct}/{byCategory[cat].total} · {Math.round((byCategory[cat].correct / byCategory[cat].total) * 100)}%
                            </span>
                        </div>
                    ))}
                </div>
            )}

            <div className="results-section">
                <p className="results-section-title">Detalii răspunsuri</p>

                <div className="results-filters">
                    {["all", "correct", "wrong"].map(f => (
                        <button
                            key={f}
                            className={`results-filter-btn ${filter === f ? "active" : ""}`}
                            onClick={() => setFilter(f)}
                        >
                            {f === "all" ? "Toate" : f === "correct" ? "Corecte" : "Greșite"}
                        </button>
                    ))}

                    <div className="results-filters-divider" />

                    <button
                        className={`results-filter-btn ${catFilter === "all" ? "active" : ""}`}
                        onClick={() => setCatFilter("all")}
                    >
                        Toate categoriile
                    </button>
                    {categories.map(cat => (
                        <button
                            key={cat}
                            className={`results-filter-btn ${catFilter === cat ? "active" : ""}`}
                            onClick={() => setCatFilter(cat)}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                <div className="results-answers">
                    {filtered.length === 0 && (
                        <p className="results-empty">Niciun răspuns pentru filtrele selectate.</p>
                    )}
                    {filtered.map((q, idx) => {
                        const isCorrect = q.selected_answer === q.correct_answer
                        return (
                            <div className={`results-answer-row ${isCorrect ? "correct" : "wrong"}`} key={idx}>
                                <span className="results-answer-icon">{isCorrect ? "✓" : "✗"}</span>
                                <div className="results-answer-body">
                                    <p className="results-answer-question">{q.question}</p>
                                    <p className="results-answer-meta">
                                        <span>Răspunsul tău: <strong>{q.selected_answer ?? "Timp expirat"}</strong></span>
                                        {!isCorrect && <span>Răspuns corect: <strong>{q.correct_answer}</strong></span>}
                                    </p>
                                </div>
                            </div>
                        )
                    })}
                </div>
            </div>

            {history && history.length > 0 && (
                <div className="results-section">
                    <p className="results-section-title">Istoricul scorurilor</p>
                    <table className="results-history-table">
                        <thead>
                            <tr>
                                <th>#</th>
                                <th>Utilizator</th>
                                <th>Scor</th>
                                <th>Data</th>
                            </tr>
                        </thead>
                        <tbody>
                            {history.map((entry, idx) => {
                                const c = entry.questions.filter(q => q.selected_answer === q.correct_answer).length
                                const t = entry.questions.length
                                const date = new Date().toLocaleDateString("ro-RO")
                                return (
                                    <tr key={idx}>
                                        <td>{idx + 1}</td>
                                        <td>{entry.name.value}</td>
                                        <td>{c}/{t}</td>
                                        <td>{date}</td>
                                    </tr>
                                )
                            })}
                        </tbody>
                    </table>
                </div>
            )}

            <button className="results-reset-btn" onClick={() => dispatch({ type: "RESET" })}>
                Încearcă din nou
            </button>

        </div>
    )
}