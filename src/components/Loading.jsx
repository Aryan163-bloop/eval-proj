export default function Loading({ label = 'Loading movies…' }) {
  return (
    <div className="loading-state text-center py-5">
      <div className="spinner-border" role="status" style={{ color: '#F2B705' }}>
        <span className="visually-hidden">Loading…</span>
      </div>
      <p className="mt-3 text-muted">{label}</p>
    </div>
  );
}
