export default function ResumeUploader({ files, onFilesChange }) {
  function handlePick(e) {
    const picked = Array.from(e.target.files || []);
    onFilesChange(picked);
  }

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-sm font-medium">Resumes</h2>
        <p className="mt-1 text-xs text-slate-400">
          Upload multiple <span className="text-slate-300">.pdf</span> or{" "}
          <span className="text-slate-300">.docx</span> files.
        </p>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <label className="inline-flex cursor-pointer items-center justify-center rounded-xl border border-slate-800 bg-slate-950/60 px-4 py-2 text-sm font-medium text-slate-100 hover:border-slate-700">
          Choose files
          <input
            type="file"
            className="hidden"
            multiple
            accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
            onChange={handlePick}
          />
        </label>

        <div className="text-xs text-slate-400">
          {files.length ? `${files.length} file(s) selected` : "No files selected"}
        </div>
      </div>

      {/* list */}
      <div className="rounded-xl border border-slate-800 bg-slate-950/40 p-3">
        {files.length === 0 ? (
          <p className="text-xs text-slate-500">Selected filenames will appear here.</p>
        ) : (
          <ul className="space-y-2">
            {files.map((f) => (
              <li
                key={f.name}
                className="flex items-center justify-between gap-3 rounded-lg border border-slate-800/60 bg-slate-900/30 px-3 py-2"
              >
                <span className="truncate text-xs text-slate-200">{f.name}</span>
                <span className="shrink-0 rounded-md bg-slate-800/60 px-2 py-0.5 text-[11px] text-slate-300">
                  {(f.size / 1024).toFixed(0)} KB
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
