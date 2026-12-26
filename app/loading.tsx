export default function Loading() {
  return (
    <div role="status" className="container-x space-y-4 py-24">
      <span className="sr-only">Loading page</span>
      <div className="h-14 w-2/3 animate-pulse rounded bg-graphite" />
      <div className="h-5 w-1/2 animate-pulse rounded bg-graphite" />
      <div className="h-64 animate-pulse rounded-lg bg-graphite/60" />
    </div>
  );
}
