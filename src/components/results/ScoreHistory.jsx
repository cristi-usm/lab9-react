import { useMemo } from "react";

function ScoreHistory({ history }) {
  const sortat = useMemo(() => {
    return [...history].sort((a, b) => {
      let pctA = a.score / a.total;
      let pctB = b.score / b.total;
      return pctB - pctA;
    });
  }, [history]);

  if (history.length === 0) return null;

  return (
    <div className="scoreHistory">
      <h3>Istoric scoruri</h3>
      <table>
        <thead>
          <tr>
            <th>#</th>
            <th>Utilizator</th>
            <th>Scor</th>
            <th>Categorie</th>
            <th>Streak</th>
            <th>Data</th>
          </tr>
        </thead>
        <tbody>
          {sortat.map((entry, i) => (
            <tr key={i}>
              <td>{i + 1}</td>
              <td>{entry.username}</td>
              <td>{entry.score}/{entry.total}</td>
              <td>{entry.category}</td>
              <td>🔥 {entry.maxStreak}</td>
              <td>{entry.date}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ScoreHistory;