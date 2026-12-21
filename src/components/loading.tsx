// Scope loading screens to routes that can start streaming before reading data.
// Article lookups must finish first so missing slugs can still send HTTP 404.
export default function Loading() {
  return (
    <div role="status" className="wrap section">
      <div className="loading" aria-hidden="true" />
      Loading…
    </div>
  );
}
