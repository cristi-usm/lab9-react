import { useState } from "react"
import { useDispatchContext, useStateContext } from "../context/QuizContext"
import "./Results.css"

export default function Results() {
    const { name, questions, category, history } = useStateContext()
    const dispatch = useDispatchContext()

    const [filter, setFilter] = useState("all")       // all | correct | wrong
    const [catFilter, setCatFilter] = useState("all") // all | category name

    const correct = questions.filter(q => q.selected_answer === q.correct_answer).length
    const total = questions.length
    const pct = Math.round((correct / total) * 100)

    const byCategory = {}
    questions.forEach(q => {
        const cat = category.value
        if (!byCategory[cat]) byCategory[cat] = { correct: 0, total: 0 }
        byCategory[cat].total++
        if (q.selected_answer === q.correct_answer) byCategory[cat].correct++
    })

    const filtered = questions.filter(q => {
        const matchFilter =
            filter === "all" ? true :
            filter === "correct" ? q.selected_answer === q.correct_answer :
            q.selected_answer !== q.correct_answer
        return matchFilter
    })

    function handleReset() {
        dispatch({ type: "RESET" })
    }

    return (
        <div className="results-container">

            {/* ── Header ── */}
            <div className="results-header">
                <p className="results-label">Rezultate</p>
                <h1 className="results-title">
                    {pct >= 80 ? "Felicitări" : pct >= 50 ? "Bună treabă" : "Mai încearcă"}, <span>{name.value}!</span>
                </h1>
            </div>

            {/* ── Score ── */}
            <div className="results-score-block">
                <div className="results-score-main">
                    <span className="results-score-number">{correct}/{total}</span>
                    <span className="results-score-pct">{pct}%</span>
                </div>
                <div className="results-score-bar">
                    <div className="results-score-bar-fill" style={{ width: `${pct}%` }} />
                </div>
            </div>

            {/* ── Per category ── */}
            <div className="results-section">
                <p className="results-section-title">Pe categorii</p>
                {Object.entries(byCategory).map(([cat, data]) => (
                    <div className="results-category-row" key={cat}>
                        <span className="results-category-name">{cat}</span>
                        <div className="results-category-bar">
                            <div
                                className="results-category-bar-fill"
                                style={{ width: `${Math.round((data.correct / data.total) * 100)}%` }}
                            />
                        </div>
                        <span className="results-category-score">
                            {data.correct}/{data.total} · {Math.round((data.correct / data.total) * 100)}%
                        </span>
                    </div>
                ))}
            </div>

            {/* ── Answer details ── */}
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
                </div>

                <div className="results-answers">
                    {filtered.map((q, idx) => {
                        const isCorrect = q.selected_answer === q.correct_answer
                        const expired = q.selected_answer === q.correct_answer && q.selected_answer === null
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

            {/* ── History ── */}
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

            {/* ── Reset ── */}
            <button className="results-reset-btn" onClick={() => handleReset()}>
                Încearcă din nou
            </button>

        </div>
    )
}