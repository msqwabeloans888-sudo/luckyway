export function ExplorerSkeleton() {
  return (
    <div role="status" className="space-y-3">
      <span className="sr-only">Loading demonstration records</span>
      {[0, 1, 2].map((i) => <div key={i} className="h-40 animate-pulse rounded-lg bg-graphite/60" />)}
    </div>
  );
}
