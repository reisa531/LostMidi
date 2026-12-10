export default function SiteLoading() {
  return <div role="status" aria-live="polite" aria-busy="true" className="animate-pulse py-6">
    <div className="border-y-2 border-line/70 py-5">
      <div className="h-3 w-28 bg-line/70" />
      <div className="mt-3.5 h-10 w-1/2 max-w-md bg-line/80" />
      <div className="mt-4 h-4 w-3/4 max-w-2xl bg-line/60" />
    </div>
    <div className="mt-7 grid gap-4 sm:grid-cols-3">
      <div className="h-24 border border-line/60 bg-surface/70" />
      <div className="h-24 border border-line/60 bg-surface/70" />
      <div className="h-24 border border-line/60 bg-surface/70" />
    </div>
    <div className="mt-7 space-y-3">
      <div className="h-14 border border-line/60 bg-surface/70" />
      <div className="h-14 border border-line/60 bg-surface/70" />
      <div className="h-14 border border-line/60 bg-surface/70" />
    </div>
  </div>;
}
