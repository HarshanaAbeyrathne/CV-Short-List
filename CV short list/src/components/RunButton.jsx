export default function RunButton({ onClick, disabled, loading }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className="btn-primary"
    >
      {loading ? "Running..." : "Run Screening"}
    </button>
  );
}
