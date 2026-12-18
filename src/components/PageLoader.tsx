interface PageLoaderProps {
  visible: boolean;
}

export default function PageLoader({ visible }: PageLoaderProps) {
  return (
    <div
      className={`page-loader ${visible ? "is-visible" : ""}`}
      role="status"
      aria-live="polite"
      aria-hidden={!visible}
    >
      <span className="page-loader-spinner" aria-hidden="true" />
      <span className="sr-only">Loading page…</span>
    </div>
  );
}
