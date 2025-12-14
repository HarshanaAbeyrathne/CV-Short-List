function Pill({ children }) {
  return (
    <span className="inline-flex items-center rounded-full border border-slate-700/70 bg-slate-950/50 px-2 py-0.5 text-[11px] text-slate-200">
      {children}
    </span>
  );
}

export default function ResultsTable({ results }) {
  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-sm font-medium">Results</h2>
        <p className="mt-1 text-xs text-slate-400">
          Showing ranked candidates (mock data).
        </p>
      </div>

      <div className="overflow-hidden rounded-xl border border-slate-800">
        <div className="overflow-auto">
          <table className="min-w-full divide-y divide-slate-800">
            <thead className="bg-slate-950/60">
              <tr>
                <th className="px-3 py-2 text-left text-xs font-semibold text-slate-300">
                  Rank
                </th>
                <th className="px-3 py-2 text-left text-xs font-semibold text-slate-300">
                  Candidate Name
                </th>
                <th className="px-3 py-2 text-left text-xs font-semibold text-slate-300">
                  Score
                </th>
                <th className="px-3 py-2 text-left text-xs font-semibold text-slate-300">
                  Top matched skills
                </th>
                <th className="px-3 py-2 text-left text-xs font-semibold text-slate-300">
                  Missing skills
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-800 bg-slate-900/20">
              {results.length === 0 ? (
                <tr>
                  <td className="px-3 py-6 text-center text-xs text-slate-500" colSpan={5}>
                    Upload resumes and click <span className="text-slate-300">Run Screening</span>.
                  </td>
                </tr>
              ) : (
                results.map((r) => (
                  <tr key={r.filename} className="hover:bg-slate-900/40">
                    <td className="px-3 py-2 text-xs text-slate-200">{r.rank}</td>
                    <td className="px-3 py-2 text-xs text-slate-200">
                      <div className="max-w-[240px] truncate">{r.candidateName}</div>
                      <div className="text-[11px] text-slate-500">{r.filename}</div>
                    </td>
                    <td className="px-3 py-2 text-xs text-slate-200">
                      {r.score.toFixed(2)}
                    </td>
                    <td className="px-3 py-2">
                      <div className="flex flex-wrap gap-1">
                        {r.topMatchedSkills.map((s) => (
                          <Pill key={s}>{s}</Pill>
                        ))}
                      </div>
                    </td>
                    <td className="px-3 py-2">
                      <div className="flex flex-wrap gap-1">
                        {r.missingSkills.map((s) => (
                          <Pill key={s}>{s}</Pill>
                        ))}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {results.length > 0 && (
        <p className="text-[11px] text-slate-500">
          Scores are mock + deterministic from filename for now.
        </p>
      )}
    </div>
  );
}
