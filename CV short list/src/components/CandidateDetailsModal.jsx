export default function CandidateDetailsModal({ open, result, onClose }) {
  if (!open || !result) return null;

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center">
      <div className="bg-slate-950 border border-slate-800 rounded-xl p-5 max-w-lg w-full">
        <h3 className="text-sm font-semibold mb-2">{result.filename}</h3>
        <p className="text-xs text-slate-400 mb-4">{result.notes}</p>

        <button onClick={onClose} className="btn-outline">
          Close
        </button>
      </div>
    </div>
  );
}
