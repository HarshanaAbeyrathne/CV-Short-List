export default function RunButton({ onClick, disabled }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={[
        "inline-flex items-center justify-center rounded-xl px-4 py-2 text-sm font-semibold",
        "transition focus:outline-none focus:ring-2 focus:ring-slate-700/50",
        disabled
          ? "cursor-not-allowed border border-slate-800 bg-slate-900/30 text-slate-500"
          : "border border-slate-700 bg-slate-100 text-slate-950 hover:bg-white",
      ].join(" ")}
    >
      Run Screening
    </button>
  );
}
