import { createContext, useContext, useReducer } from 'react';
import questions from '../data/questions.json';

const QuizContext = createContext();

const STORAGE_KEY = 'quiz-active-session';
const SCORES_KEY = 'quiz-scores';

function shuffleArray(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
}

const initialState = {
    phase: 'start', // 'start' | 'quiz' | 'results'
    config: null,
    questions: [],
    currentIndex: 0,
    answers: [],
    streak: 0,
    maxStreak: 0,
    scores: JSON.parse(localStorage.getItem(SCORES_KEY) || '[]'),
};

function quizReducer(state, action) {
    switch (action.type) {
        case 'START_QUIZ': {
            const { username, category, count, timeLimit } = action.payload;
            const pool = category === 'Toate'
                ? questions
                : questions.filter(q => q.category === category);
            const selected = shuffleArray(pool).slice(0, count).map(q => ({
                ...q,
                options: shuffleArray(q.options),
            }));
            const newState = {
                ...state,
                phase: 'quiz',
                config: { username, category, count, timeLimit },
                questions: selected,
                currentIndex: 0,
                answers: [],
                streak: 0,
                maxStreak: 0,
            };
            localStorage.setItem(STORAGE_KEY, JSON.stringify(newState));
            return newState;
        }

        case 'ANSWER_QUESTION': {
            const { questionId, selectedAnswer, isCorrect, timedOut } = action.payload;
            const newStreak = isCorrect ? state.streak + 1 : 0;
            const newMaxStreak = Math.max(state.maxStreak, newStreak);
            const newAnswers = [
                ...state.answers,
                { questionId, selectedAnswer, isCorrect, timedOut },
            ];
            const newIndex = state.currentIndex + 1;
            const isFinished = newIndex >= state.questions.length;

            let newScores = state.scores;
            if (isFinished) {
                const correct = newAnswers.filter(a => a.isCorrect).length;
                const pct = Math.round((correct / state.questions.length) * 100);
                const entry = {
                    username: state.config.username,
                    score: correct,
                    total: state.questions.length,
                    percentage: pct,
                    maxStreak: newMaxStreak,
                    category: state.config.category,
                    date: new Date().toISOString(),
                };
                newScores = [entry, ...state.scores]
                    .sort((a, b) => b.percentage - a.percentage || b.maxStreak - a.maxStreak)
                    .slice(0, 50);
                localStorage.setItem(SCORES_KEY, JSON.stringify(newScores));
                localStorage.removeItem(STORAGE_KEY);
            }

            const newState = {
                ...state,
                answers: newAnswers,
                currentIndex: newIndex,
                streak: newStreak,
                maxStreak: newMaxStreak,
                phase: isFinished ? 'results' : 'quiz',
                scores: newScores,
            };

            if (!isFinished) {
                localStorage.setItem(STORAGE_KEY, JSON.stringify(newState));
            }

            return newState;
        }

        case 'RESTORE_SESSION': {
            return { ...state, ...action.payload };
        }

        case 'RESET': {
            localStorage.removeItem(STORAGE_KEY);
            return {
                ...initialState,
                scores: state.scores,
            };
        }

        default:
            return state;
    }
}

export function QuizProvider({ children }) {
    const [state, dispatch] = useReducer(quizReducer, initialState, (init) => {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
            try {
                const parsed = JSON.parse(saved);
                if (parsed.phase === 'quiz') return { ...init, ...parsed };
            } catch { }
        }
        return init;
    });

    return (
        <QuizContext.Provider value={{ state, dispatch }}>
            {children}
        </QuizContext.Provider>
    );
}

export function useQuiz() {
    return useContext(QuizContext);
}

export { questions };
