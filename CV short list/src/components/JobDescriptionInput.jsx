export default function JobDescriptionInput({ value, onChange }) {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-sm font-medium">Job Description</h2>
        <span className="text-xs text-slate-400">
          {value?.length ?? 0} chars
        </span>
      </div>

      <textarea
        className="min-h-[180px] w-full resize-y rounded-xl border border-slate-800 bg-slate-950/60 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 outline-none focus:border-slate-600 focus:ring-2 focus:ring-slate-700/40"
        placeholder="Paste the job description here..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />

      <div className="flex items-center gap-2 text-xs text-slate-400">
        <span className="inline-flex h-2 w-2 rounded-full bg-emerald-400/80" />
        Optional for Stage 1 — you can wire parsing later.
      </div>
    </div>
  );
}
