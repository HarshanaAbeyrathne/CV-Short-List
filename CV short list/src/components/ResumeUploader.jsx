const ALLOWED_MIME = new Set([
  "application/pdf",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
]);

export default function ResumeUploader({
  files,
  onFilesChange,
  maxFiles,
  maxBytes,
  disabled,
}) {
  function handlePick(e) {
    const picked = Array.from(e.target.files || []);
    e.target.value = "";

    const next = [...files];
    const errors = [];

    for (const f of picked) {
      if (next.length >= maxFiles) {
        errors.push({ filename: f.name, message: "File limit reached" });
        continue;
      }
      if (!ALLOWED_MIME.has(f.type)) {
        errors.push({ filename: f.name, message: "Only .pdf / .docx allowed" });
        continue;
      }
      if (f.size > maxBytes) {
        errors.push({ filename: f.name, message: "File too large" });
        continue;
      }
      next.push(f);
    }

    onFilesChange(next, errors);
  }

  function removeFile(file) {
    onFilesChange(
      files.filter((f) => f !== file),
      []
    );
  }

  return (
    <div className="space-y-3">
      <h2 className="text-sm font-medium">Resumes</h2>

      <label className="btn-outline">
        Choose files
        <input
          type="file"
          multiple
          disabled={disabled}
          onChange={handlePick}
          className="hidden"
        />
      </label>

      <ul className="space-y-2">
        {files.map((f) => (
          <li key={f.name} className="flex justify-between text-xs">
            {f.name}
            <button onClick={() => removeFile(f)} className="text-red-400">
              Remove
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
