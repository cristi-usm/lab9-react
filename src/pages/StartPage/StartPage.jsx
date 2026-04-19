import { useState, useCallback, useMemo, memo } from "react";
import { useQuiz } from "../../hooks/useQuiz";
import { useTheme } from "../../hooks/useTheme"; // Adăugat pentru consistență cu contextul global
import timeData from "../../data/time.json";
import categoryData from "../../data/category.json";
import difficultyData from "../../data/difficulty.json";
import { HistorySection } from "../../components/HistorySection";

const StartPage = memo(function StartPage() {
    const { dispatch } = useQuiz();
    const { isDarkMode } = useTheme(); // Consumăm tema pentru stilizare card
    const [error, setError] = useState("");

    const [formState, setFormState] = useState({
        name: "",
        category: "Toate",
        difficulty: "Toate",
        timeLimit: 30
    });

    const categories = useMemo(() => categoryData, []);
    const difficulties = useMemo(() => difficultyData, []);
    const times = useMemo(() => timeData, []);

    const handleSubmit = useCallback((e) => {
        e.preventDefault();

        if (formState.name.trim().length < 3) {
            setError("Numele trebuie sa aiba cel putin 3 caractere!");
            return;
        }
        setError("");

        dispatch({
            type: "START_QUIZ",
            payload: {
                name: formState.name,
                category: formState.category,
                difficulty: formState.difficulty,
                timeLimit: formState.timeLimit
            }
        });
    }, [dispatch, formState]);

    return (
        <section className="start-page container py-5">
            <div className={`card shadow-lg p-4 mx-auto ${isDarkMode ? 'bg-dark text-white border-secondary' : ''}`} style={{ maxWidth: "600px" }}>
                <h1 className="text-center mb-4 text-primary fw-bold display-5">Quiz Challenge!</h1>
                
                <form action="" onSubmit={handleSubmit} noValidate>
                    <div className="form-group mb-3">
                        <label htmlFor="username" className="form-label fw-bold">Numele tau:</label>
                        <input 
                            type="text" 
                            id="username" 
                            /* FIX: Adăugăm clasa 'is-invalid' când avem eroare pentru ca Bootstrap să afișeze feedback-ul */
                            className={`form-control ${error ? "is-invalid" : ""} ${isDarkMode ? 'bg-dark text-white border-secondary' : ''}`}
                            value={formState.name} 
                            onChange={(e) => {
                                setFormState(prev => ({ ...prev, name: e.target.value }));
                                if (error) setError(""); // Curățăm eroarea în timp ce scrie
                            }} 
                            required 
                        />
                        {/* FIX: Mesajul va fi vizibil acum deoarece input-ul are clasa is-invalid */}
                        {error && <div className="invalid-feedback fw-bold">{error}</div>}
                    </div>

                    <div className="form-group mb-3">
                        <label htmlFor="category" className="form-label fw-bold">Alege categoriile:</label>
                        <select 
                            id="category" 
                            className={`form-select ${isDarkMode ? 'bg-dark text-white border-secondary' : ''}`}
                            value={formState.category} 
                            onChange={(e) => setFormState(prev => ({ ...prev, category: e.target.value }))}
                        >
                            <option value={formState.category}>{formState.category}</option>
                            {categories.map((c) => (
                                <option key={c.id} value={c.category}>{c.category}</option>
                            ))}
                        </select>
                    </div>

                    <div className="form-group mb-3">
                        <label htmlFor="difficulty" className="form-label fw-bold">Alege dificultatea:</label>
                        <select 
                            id="difficulty" 
                            className={`form-select ${isDarkMode ? 'bg-dark text-white border-secondary' : ''}`}
                            value={formState.difficulty} 
                            onChange={(e) => setFormState(prev => ({ ...prev, difficulty: e.target.value }))}
                        >
                            <option value={formState.difficulty}>{formState.difficulty}</option>
                            {difficulties.map((d) => (
                                <option key={d.id} value={d.difficulty}>{d.difficulty}</option>
                            ))}
                        </select>
                    </div>

                    <div className="form-group mb-4">
                        <label htmlFor="time" className="form-label fw-bold">Timp limita per intrebare:</label>
                        <select 
                            id="time" 
                            className={`form-select ${isDarkMode ? 'bg-dark text-white border-secondary' : ''}`}
                            value={formState.timeLimit} 
                            onChange={(e) => setFormState(prev => ({ ...prev, timeLimit: e.target.value }))}
                        >
                            <option value={formState.timeLimit}>{formState.timeLimit}</option>
                            {times.map((t) => (
                                <option key={t.id} value={t.sec}>{t.sec}</option>
                            ))}
                        </select>
                    </div>

                    <button type="submit" className="btn btn-primary btn-lg w-100 shadow-sm fw-bold start-btn">
                        Începe Quiz-ul
                    </button>
                </form>
            </div>

            <div className={`mt-5 card shadow-sm p-3 ${isDarkMode ? 'bg-dark border-secondary' : ''}`}>
                <HistorySection />
            </div>
        </section>
    );
});

export default StartPage;