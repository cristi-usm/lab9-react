import { useState, useMemo, useCallback } from 'react';
import { useQuiz, questions } from '../context/QuizContext';
import { useTheme } from '../context/ThemeContext';
import styles from './StartPage.module.css';

const CATEGORIES = ['Toate', 'Astronomie', 'Tehnologie', 'Biologie'];
const TIME_OPTIONS = [
    { label: 'Nelimitat', value: 0 },
    { label: '10 secunde', value: 10 },
    { label: '15 secunde', value: 15 },
    { label: '20 secunde', value: 20 },
    { label: '30 secunde', value: 30 },
];

export default function StartPage() {
    const { dispatch } = useQuiz();
    const { theme, toggleTheme } = useTheme();
    const [username, setUsername] = useState('');
    const [category, setCategory] = useState('Toate');
    const [count, setCount] = useState(10);
    const [timeLimit, setTimeLimit] = useState(0);
    const [error, setError] = useState('');

    const availableCounts = useMemo(() => {
        const pool = category === 'Toate' ? questions : questions.filter(q => q.category === category);
        const total = pool.length;
        return [5, 10, 15, 20].filter(n => n <= total).concat(total !== 5 && total !== 10 && total !== 15 && total !== 20 ? [total] : []);
    }, [category]);

    const handleStart = useCallback(() => {
        if (!username.trim()) {
            setError('Te rugăm să introduci un nume de utilizator.');
            return;
        }
        setError('');
        dispatch({ type: 'START_QUIZ', payload: { username: username.trim(), category, count, timeLimit } });
    }, [username, category, count, timeLimit, dispatch]);

    const handleCategoryChange = useCallback((cat) => {
        setCategory(cat);
        setCount(prev => {
            const pool = cat === 'Toate' ? questions : questions.filter(q => q.category === cat);
            if (prev > pool.length) return Math.min(pool.length, 10);
            return prev;
        });
    }, []);

    return (
        <div className={styles.page}>
            <button className={styles.themeToggle} onClick={toggleTheme} title="Schimbă tema">
                {theme === 'dark' ? '☀️' : '🌙'}
            </button>

            <div className={styles.hero}>
                <div className={styles.badge}>🔬 Știință & Tehnologie</div>
                <h1 className={styles.title}>
                    <span className={styles.titleAccent}>COSMOS</span>
                    <span className={styles.titleSub}>QUIZ</span>
                </h1>
                <p className={styles.subtitle}>Testează-ți cunoștințele în Astronomie, Tehnologie și Biologie</p>
            </div>

            <div className={styles.card}>
                <div className={styles.field}>
                    <label className={styles.label}>Nume utilizator</label>
                    <input
                        className={`${styles.input} ${error ? styles.inputError : ''}`}
                        type="text"
                        placeholder="Introdu numele tău..."
                        value={username}
                        onChange={e => { setUsername(e.target.value); setError(''); }}
                        onKeyDown={e => e.key === 'Enter' && handleStart()}
                    />
                    {error && <span className={styles.error}>{error}</span>}
                </div>

                <div className={styles.field}>
                    <label className={styles.label}>Categorie</label>
                    <div className={styles.pills}>
                        {CATEGORIES.map(cat => (
                            <button
                                key={cat}
                                className={`${styles.pill} ${category === cat ? styles.pillActive : ''}`}
                                onClick={() => handleCategoryChange(cat)}
                            >
                                {cat === 'Astronomie' ? '🌌' : cat === 'Tehnologie' ? '💻' : cat === 'Biologie' ? '🧬' : '✨'} {cat}
                            </button>
                        ))}
                    </div>
                </div>

                <div className={styles.row}>
                    <div className={styles.field}>
                        <label className={styles.label}>Număr întrebări</label>
                        <div className={styles.pills}>
                            {availableCounts.map(n => (
                                <button
                                    key={n}
                                    className={`${styles.pill} ${count === n ? styles.pillActive : ''}`}
                                    onClick={() => setCount(n)}
                                >
                                    {n === (category === 'Toate' ? 45 : 15) ? `Toate (${n})` : n}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className={styles.field}>
                        <label className={styles.label}>Timp per întrebare</label>
                        <select
                            className={styles.select}
                            value={timeLimit}
                            onChange={e => setTimeLimit(Number(e.target.value))}
                        >
                            {TIME_OPTIONS.map(opt => (
                                <option key={opt.value} value={opt.value}>{opt.label}</option>
                            ))}
                        </select>
                    </div>
                </div>

                <button className={styles.startBtn} onClick={handleStart}>
                    <span>Începe Quiz-ul</span>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <polyline points="9 18 15 12 9 6" />
                    </svg>
                </button>
            </div>

            <div className={styles.stats}>
                <div className={styles.stat}><span className={styles.statNum}>45</span><span>Întrebări</span></div>
                <div className={styles.statDiv} />
                <div className={styles.stat}><span className={styles.statNum}>3</span><span>Categorii</span></div>
                <div className={styles.statDiv} />
                <div className={styles.stat}><span className={styles.statNum}>3</span><span>Dificultăți</span></div>
            </div>
        </div>
    );
}
