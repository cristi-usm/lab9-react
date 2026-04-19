import { useMemo, memo } from "react";
import { useQuiz } from "../hooks/useQuiz";
import { useTheme } from "../hooks/useTheme";

export const HistorySection = memo(function HistorySection() {
    const { state } = useQuiz();
    const { isDarkMode } = useTheme();

    const recentHistory = useMemo(() => {
        return state.history.slice(0, 5);
    }, [state.history]);

    return (
        <div className={`history-section mt-4 p-9 rounded shadow-sm ${isDarkMode ? "bg-dark text-white border border-secondary" : "bg-light text-dark"}`}>
            <h3 className="h5 mb-4 border-bottom pb-2 fw-bold text-primary">Istoric Jocuri</h3>
            
            {recentHistory.length > 0 ? (
                <div className="table-responsive">
                    <table className={`table table-hover ${isDarkMode ? "table-dark" : "table-light"}`}>
                        <thead className="small text-uppercase text-muted">
                            <tr>
                                <th>Utilizator</th>
                                <th>Dată</th>
                                <th>Categorie</th>
                                <th >Scor</th>
                                <th className="text-end">Max Streak</th>
                            </tr>
                        </thead>
                        <tbody className="align-middle">
                            {recentHistory.map((game) => (
                                <tr key={game.id}>
                                    <td className="fw-bold">{game.userName}</td>
                                    <td className="small">{game.date}</td>
                                    <td>
                                        <span className="badge bg-secondary opacity-75">{game.category}</span>
                                    </td>
                                    <td className="text-end fw-bold text-success">
                                        {game.score} / {game.totalQuestions}
                                    </td>
                                    <td className="text-end fw-bold text-success">
                                        {game.maxStreak}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            ) : (
                <div className="text-center py-3">
                    <p className="text-muted mb-0 italic">ohh.. nu exista istoric de joc :(</p>
                </div>
            )}
        </div>
    );
});