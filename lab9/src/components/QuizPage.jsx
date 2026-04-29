import { useState, useCallback, memo } from 'react';
import { useQuiz } from '../context/QuizContext';
import { useTheme } from '../context/ThemeContext';
import Timer from './Timer';
import styles from './QuizPage.module.css';

const DIFF_COLORS = { ușor: '#22c55e', mediu: '#f59e0b', dificil: '#ef4444' };

const OptionButton = memo(function OptionButton({ option, state, onClick }) {
    return (
        <button
            className={`${styles.option} ${state === 'correct' ? styles.correct : state === 'wrong' ? styles.wrong : state === 'revealed' ? styles.revealed : ''}`}
            onClick={onClick}
            disabled={state !== null}
        >
            <span className={styles.optionText}>{option}</span>
            {state === 'correct' && <span className={styles.icon}>✓</span>}
            {state === 'wrong' && <span className={styles.icon}>✗</span>}
        </button>
    );
});

export default function QuizPage() {
    const { state, dispatch } = useQuiz();
    const { theme, toggleTheme } = useTheme();
    const { questions, currentIndex, config, streak, maxStreak } = state;
    const question = questions[currentIndex];

    const [selected, setSelected] = useState(null);
    const [answered, setAnswered] = useState(false);

    const handleAnswer = useCallback((option) => {
        if (answered) return;
        const isCorrect = option === question.correctAnswer;
        setSelected(option);
        setAnswered(true);

        setTimeout(() => {
            dispatch({
                type: 'ANSWER_QUESTION',
                payload: { questionId: question.id, selectedAnswer: option, isCorrect, timedOut: false },
            });
            setSelected(null);
            setAnswered(false);
        }, 900);
    }, [answered, question, dispatch]);

    const handleExpire = useCallback(() => {
        if (answered) return;
        setAnswered(true);
        setSelected('__timeout__');
        setTimeout(() => {
            dispatch({
                type: 'ANSWER_QUESTION',
                payload: { questionId: question.id, selectedAnswer: null, isCorrect: false, timedOut: true },
            });
            setSelected(null);
            setAnswered(false);
        }, 900);
    }, [answered, question, dispatch]);

    const getOptionState = useCallback((opt) => {
        if (!answered) return null;
        if (opt === question.correctAnswer) return 'correct';
        if (opt === selected) return 'wrong';
        return null;
    }, [answered, selected, question]);

    const progress = ((currentIndex) / questions.length) * 100;

    return (
        <div className={styles.page}>
            <button className={styles.themeToggle} onClick={toggleTheme}>{theme === 'dark' ? '☀️' : '🌙'}</button>

            <div className={styles.header}>
                <div className={styles.meta}>
                    <span className={styles.catBadge}>
                        {question.category === 'Astronomie' ? '🌌' : question.category === 'Tehnologie' ? '💻' : '🧬'} {question.category}
                    </span>
                    <span className={styles.diffBadge} style={{ color: DIFF_COLORS[question.difficulty] }}>
                        ● {question.difficulty}
                    </span>
                </div>
                <div className={styles.headerRight}>
                    {streak >= 2 && (
                        <div className={styles.streak}>
                            🔥 <span>{streak}</span>
                        </div>
                    )}
                    <Timer key={currentIndex} questionKey={currentIndex} duration={config.timeLimit} onExpire={handleExpire} />
                </div>
            </div>

            <div className={styles.progress}>
                <div className={styles.progressText}>
                    <span>{currentIndex + 1} / {questions.length}</span>
                    <span>Streak max: {maxStreak}</span>
                </div>
                <div className={styles.progressBar}>
                    <div className={styles.progressFill} style={{ width: `${progress}%` }} />
                </div>
            </div>

            <div className={styles.questionCard}>
                <div className={styles.qNum}>Q{currentIndex + 1}</div>
                <p className={styles.questionText}>{question.question}</p>
            </div>

            <div className={styles.options}>
                {question.options.map(opt => (
                    <OptionButton
                        key={opt}
                        option={opt}
                        state={answered ? getOptionState(opt) : null}
                        onClick={() => handleAnswer(opt)}
                    />
                ))}
            </div>

            {answered && selected === '__timeout__' && (
                <div className={styles.timeoutMsg}>⏱ Timp expirat!</div>
            )}
        </div>
    );
}
