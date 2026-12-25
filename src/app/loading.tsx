export default function Loading() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-6xl items-center justify-center px-4 pt-28">
      <div className="flex flex-col items-center gap-3">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-[var(--border-subtle)] border-t-[var(--accent-orange)]" />
        <p className="font-mono text-xs text-[var(--text-secondary)]">Loading experience...</p>
      </div>
    </div>
  );
}
