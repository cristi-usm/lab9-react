import { useState, useMemo, useCallback, memo } from 'react';
import { useQuiz } from '../context/QuizContext';
import { useTheme } from '../context/ThemeContext';
import styles from './ResultsPage.module.css';

const CATEGORIES = ['Toate', 'Astronomie', 'Tehnologie', 'Biologie'];

const AnswerCard = memo(function AnswerCard({ answer, question }) {
    return (
        <div className={`${styles.answerCard} ${answer.isCorrect ? styles.cardCorrect : styles.cardWrong}`}>
            <div className={styles.cardHeader}>
                <span className={styles.cardIcon}>{answer.isCorrect ? '✓' : answer.timedOut ? '⏱' : '✗'}</span>
                <span className={styles.cardCat}>{question.category}</span>
                <span className={styles.cardDiff}>{question.difficulty}</span>
            </div>
            <p className={styles.cardQuestion}>{question.question}</p>
            {!answer.isCorrect && (
                <div className={styles.cardAnswers}>
                    <div className={styles.cardGiven}>
                        <span>Răspuns dat:</span>
                        <strong>{answer.timedOut ? 'Timp expirat' : answer.selectedAnswer}</strong>
                    </div>
                    <div className={styles.cardCorrectAns}>
                        <span>Răspuns corect:</span>
                        <strong>{question.correctAnswer}</strong>
                    </div>
                </div>
            )}
        </div>
    );
});

export default function ResultsPage() {
    const { state, dispatch } = useQuiz();
    const { theme, toggleTheme } = useTheme();
    const { answers, questions, maxStreak, scores, config } = state;

    const [tab, setTab] = useState('all');
    const [filterCat, setFilterCat] = useState('Toate');

    const correctCount = useMemo(() => answers.filter(a => a.isCorrect).length, [answers]);
    const percentage = useMemo(() => Math.round((correctCount / answers.length) * 100), [correctCount, answers]);

    const categoryStats = useMemo(() => {
        return CATEGORIES.filter(c => c !== 'Toate').map(cat => {
            const catQs = questions.filter(q => q.category === cat);
            const catAnswers = answers.filter(a => catQs.some(q => q.id === a.questionId));
            const correct = catAnswers.filter(a => a.isCorrect).length;
            return { cat, correct, total: catQs.length };
        }).filter(s => s.total > 0);
    }, [questions, answers]);

    const filteredAnswers = useMemo(() => {
        return answers.filter(a => {
            const q = questions.find(q => q.id === a.questionId);
            const tabOk = tab === 'all' || (tab === 'correct' && a.isCorrect) || (tab === 'wrong' && !a.isCorrect);
            const catOk = filterCat === 'Toate' || q?.category === filterCat;
            return tabOk && catOk;
        });
    }, [answers, questions, tab, filterCat]);

    const handleReset = useCallback(() => dispatch({ type: 'RESET' }), [dispatch]);

    const grade = percentage >= 80 ? '🌟 Excelent!' : percentage >= 60 ? '👍 Bine!' : percentage >= 40 ? '📚 Continuă!' : '💪 Nu te opri!';

    return (
        <div className={styles.page}>
            <button className={styles.themeToggle} onClick={toggleTheme}>{theme === 'dark' ? '☀️' : '🌙'}</button>

            {/* Score Hero */}
            <div className={styles.hero}>
                <div className={styles.scoreRing}>
                    <svg viewBox="0 0 120 120" width="140" height="140">
                        <circle cx="60" cy="60" r="52" fill="none" stroke="var(--surface2)" strokeWidth="8" />
                        <circle
                            cx="60" cy="60" r="52" fill="none"
                            stroke="var(--accent)" strokeWidth="8"
                            strokeDasharray={`${2 * Math.PI * 52}`}
                            strokeDashoffset={`${2 * Math.PI * 52 * (1 - percentage / 100)}`}
                            strokeLinecap="round"
                            transform="rotate(-90 60 60)"
                            style={{ transition: 'stroke-dashoffset 1s ease' }}
                        />
                    </svg>
                    <div className={styles.scoreInner}>
                        <span className={styles.scorePct}>{percentage}%</span>
                        <span className={styles.scoreLabel}>{correctCount}/{answers.length}</span>
                    </div>
                </div>
                <h2 className={styles.grade}>{grade}</h2>
                <p className={styles.username}>{config?.username}</p>
            </div>

            {/* Stats Row */}
            <div className={styles.statsRow}>
                <div className={styles.statBox}>
                    <span className={styles.statVal}>🔥 {maxStreak}</span>
                    <span className={styles.statLbl}>Streak max</span>
                </div>
                <div className={styles.statBox}>
                    <span className={styles.statVal}>✓ {correctCount}</span>
                    <span className={styles.statLbl}>Corecte</span>
                </div>
                <div className={styles.statBox}>
                    <span className={styles.statVal}>✗ {answers.length - correctCount}</span>
                    <span className={styles.statLbl}>Greșite</span>
                </div>
            </div>

            {/* Category breakdown */}
            <div className={styles.section}>
                <h3 className={styles.sectionTitle}>Performanță pe categorii</h3>
                <div className={styles.catStats}>
                    {categoryStats.map(({ cat, correct, total }) => {
                        const pct = total > 0 ? Math.round((correct / total) * 100) : 0;
                        return (
                            <div key={cat} className={styles.catStat}>
                                <div className={styles.catStatHeader}>
                                    <span>{cat === 'Astronomie' ? '🌌' : cat === 'Tehnologie' ? '💻' : '🧬'} {cat}</span>
                                    <span className={styles.catScore}>{correct}/{total}</span>
                                </div>
                                <div className={styles.catBar}>
                                    <div className={styles.catBarFill} style={{ width: `${pct}%` }} />
                                </div>
                                <span className={styles.catPct}>{pct}%</span>
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* Answer Review */}
            <div className={styles.section}>
                <h3 className={styles.sectionTitle}>Revizuire răspunsuri</h3>
                <div className={styles.filters}>
                    <div className={styles.tabs}>
                        {[['all', 'Toate'], ['correct', 'Corecte'], ['wrong', 'Greșite']].map(([val, lbl]) => (
                            <button key={val} className={`${styles.tab} ${tab === val ? styles.tabActive : ''}`} onClick={() => setTab(val)}>
                                {lbl}
                            </button>
                        ))}
                    </div>
                    <select className={styles.catFilter} value={filterCat} onChange={e => setFilterCat(e.target.value)}>
                        {CATEGORIES.map(c => <option key={c}>{c}</option>)}
                    </select>
                </div>
                <div className={styles.answerList}>
                    {filteredAnswers.length === 0
                        ? <p className={styles.empty}>Niciun răspuns în această selecție.</p>
                        : filteredAnswers.map(a => {
                            const q = questions.find(q => q.id === a.questionId);
                            return q ? <AnswerCard key={a.questionId} answer={a} question={q} /> : null;
                        })
                    }
                </div>
            </div>

            {/* Scoreboard */}
            <div className={styles.section}>
                <h3 className={styles.sectionTitle}>🏆 Top Scoruri</h3>
                <div className={styles.tableWrap}>
                    <table className={styles.table}>
                        <thead>
                            <tr>
                                <th>#</th>
                                <th>Utilizator</th>
                                <th>Categorie</th>
                                <th>Scor</th>
                                <th>%</th>
                                <th>🔥</th>
                            </tr>
                        </thead>
                        <tbody>
                            {scores.slice(0, 10).map((s, i) => (
                                <tr key={i} className={s.username === config?.username ? styles.myRow : ''}>
                                    <td className={styles.rank}>{i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : i + 1}</td>
                                    <td className={styles.nameCell}>{s.username}</td>
                                    <td><span className={styles.smallBadge}>{s.category}</span></td>
                                    <td>{s.score}/{s.total}</td>
                                    <td><strong>{s.percentage}%</strong></td>
                                    <td>{s.maxStreak}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            <button className={styles.resetBtn} onClick={handleReset}>
                🔄 Încearcă din nou
            </button>
        </div>
    );
}
