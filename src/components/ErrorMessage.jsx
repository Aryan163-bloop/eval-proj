export default function ErrorMessage({ message, onRetry }) {
  return (
    <div className="alert error-alert d-flex flex-column flex-sm-row align-items-sm-center justify-content-between gap-2">
      <span>⚠️ {message}</span>
      {onRetry && (
        <button className="btn btn-sm btn-outline-accent" onClick={onRetry}>
          Try again
        </button>
      )}
    </div>
  );
}
