export default function ResultsTable({ results, onViewDetails }) {
  return (
    <div>
      <h2 className="text-sm font-medium mb-3">Results</h2>

      {results.length === 0 ? (
        <p className="text-xs text-slate-500">No results yet.</p>
      ) : (
        <table className="w-full text-xs">
          <thead>
            <tr className="text-left border-b border-slate-700">
              <th>Rank</th>
              <th>Candidate</th>
              <th>Score</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {results.map((r) => (
              <tr key={r.filename} className="border-b border-slate-800">
                <td>{r.rank}</td>
                <td>{r.filename}</td>
                <td>{r.score.toFixed(2)}</td>
                <td>
                  <button
                    onClick={() => onViewDetails(r)}
                    className="text-sky-400"
                  >
                    View details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
