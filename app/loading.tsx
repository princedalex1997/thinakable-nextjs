export default function Loading() {
  return (
    <div
      className="flex min-h-[60vh] items-center justify-center bg-background px-4"
      role="status"
      aria-live="polite"
    >
      <div className="enter flex flex-col items-center gap-4">
        <span
          className="h-8 w-8 animate-spin rounded-full border-2 border-border border-t-foreground motion-reduce:animate-none"
          aria-hidden="true"
        />
        <p className="text-sm font-medium text-muted">Loading…</p>
      </div>
    </div>
  );
}
