import React, { useMemo, useState } from 'react';
import { useQuiz } from '../context/QuizContext';
import { useLocalStorage } from '../hooks/useLocalStorage';

interface ScoreEntry {
  username: string;
  score: number;
  total: number;
  date: string;
}

const ResultsPage: React.FC = () => {
  const { state, dispatch } = useQuiz();
  const { questions, answers, maxStreak, username } = state;

  const [scores, setScores] = useLocalStorage<ScoreEntry[]>('quiz_history', []);
  const [filter, setFilter] = useState<'All' | 'Correct' | 'Incorrect'>('All');
  const [categoryFilter, setCategoryFilter] = useState('All');

  const totalCorrect = useMemo(() => answers.filter((a) => a.isCorrect).length, [answers]);
  const percentage = useMemo(() => ((totalCorrect / questions.length) * 100).toFixed(1), [totalCorrect, questions.length]);

  const categoryStats = useMemo(() => {
    const stats: Record<string, { correct: number; total: number }> = {};
    questions.forEach((q, index) => {
      const answer = answers[index];
      if (!stats[q.category]) {
        stats[q.category] = { correct: 0, total: 0 };
      }
      stats[q.category].total++;
      if (answer && answer.isCorrect) {
        stats[q.category].correct++;
      }
    });
    return stats;
  }, [questions, answers]);

  const categories = useMemo(() => ['All', ...Object.keys(categoryStats)], [categoryStats]);

  const filteredReview = useMemo(() => {
    return questions.map((q, i) => ({ ...q, ...answers[i] }))
      .filter((q) => {
        const matchesType = 
          filter === 'All' || 
          (filter === 'Correct' && q.isCorrect) || 
          (filter === 'Incorrect' && !q.isCorrect);
        const matchesCategory = categoryFilter === 'All' || q.category === categoryFilter;
        return matchesType && matchesCategory;
      });
  }, [questions, answers, filter, categoryFilter]);

  React.useEffect(() => {
    // Only save once when finished
    const newEntry: ScoreEntry = {
      username,
      score: totalCorrect,
      total: questions.length,
      date: new Date().toLocaleString()
    };
    setScores(prev => [...prev, newEntry].sort((a, b) => b.score/b.total - a.score/a.total).slice(0, 10));
  }, []);

  return (
    <div className="bg-card-bg p-8 rounded-lg shadow-md">
      <h1 className="text-3xl font-bold mb-6 text-center">Quiz Finished!</h1>
      <div className="bg-bg p-5 rounded-lg border border-border mb-8">
        <p className="text-lg">User: <span className="font-bold">{username}</span></p>
        <p className="text-lg">Score: <span className="font-bold">{totalCorrect} / {questions.length} ({percentage}%)</span></p>
        <p className="text-lg text-orange-500 font-bold">Max Streak: <span>{maxStreak} 🔥</span></p>
      </div>

      <div className="mb-8">
        <h3 className="text-xl font-bold mb-3 border-b border-border pb-2">Category Breakdown</h3>
        <div className="flex flex-wrap gap-2">
          {Object.entries(categoryStats).map(([cat, stat]) => (
            <div key={cat} className="bg-secondary/10 px-3 py-1 rounded-full text-sm">
              <span className="font-semibold">{cat}:</span> {stat.correct}/{stat.total}
            </div>
          ))}
        </div>
      </div>

      <div className="mb-8">
        <h3 className="text-xl font-bold mb-4">Review Answers</h3>
        <div className="flex flex-wrap gap-2 mb-4">
          <button 
            onClick={() => setFilter('All')} 
            className={`px-4 py-2 rounded text-sm font-semibold transition-all ${filter === 'All' ? 'bg-secondary text-white' : 'bg-bg text-text border border-border hover:border-secondary/50'}`}
          >
            All
          </button>
          <button 
            onClick={() => setFilter('Correct')} 
            className={`px-4 py-2 rounded text-sm font-semibold transition-all ${filter === 'Correct' ? 'bg-correct text-white' : 'bg-bg text-text border border-border hover:border-correct/50'}`}
          >
            Correct
          </button>
          <button 
            onClick={() => setFilter('Incorrect')} 
            className={`px-4 py-2 rounded text-sm font-semibold transition-all ${filter === 'Incorrect' ? 'bg-incorrect text-white' : 'bg-bg text-text border border-border hover:border-incorrect/50'}`}
          >
            Incorrect
          </button>
          
          <select 
            className="px-4 py-2 rounded text-sm font-semibold bg-bg text-text border border-border focus:outline-none focus:ring-2 focus:ring-primary ml-auto"
            value={categoryFilter} 
            onChange={(e) => setCategoryFilter(e.target.value)}
          >
            {categories.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>

        <div className="space-y-3">
          {filteredReview.map((q, i) => (
            <div key={i} className={`p-4 rounded border-l-4 bg-bg ${q.isCorrect ? 'border-correct' : 'border-incorrect'}`}>
              <p className="font-bold mb-1">Q: {q.question}</p>
              <p className="text-sm">Your Answer: <span className={q.isCorrect ? 'text-correct font-semibold' : 'text-incorrect font-semibold'}>{q.selectedAnswer || 'None'}</span></p>
              {!q.isCorrect && <p className="text-sm text-correct font-semibold mt-1">Correct Answer: {q.answer}</p>}
            </div>
          ))}
        </div>
      </div>

      <div className="mb-8">
        <h3 className="text-xl font-bold mb-4">Top Scores</h3>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-secondary text-white">
                <th className="p-3 text-left">User</th>
                <th className="p-3 text-left">Score</th>
                <th className="p-3 text-left">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {scores.map((s, i) => (
                <tr key={i} className="hover:bg-secondary/5 transition-colors">
                  <td className="p-3 border border-border">{s.username}</td>
                  <td className="p-3 border border-border">{s.score}/{s.total}</td>
                  <td className="p-3 border border-border text-sm">{s.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <button 
        className="w-full bg-primary text-white py-4 rounded-lg font-bold text-lg hover:opacity-90 transition-all"
        onClick={() => dispatch({ type: 'RESET' })}
      >
        Try Again
      </button>
    </div>
  );
};

export default React.memo(ResultsPage);
