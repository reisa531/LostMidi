export default function SiteLoading() {
  return <div role="status" aria-live="polite" className="animate-pulse py-8">
    <div className="h-3.5 w-32 bg-line/70" />
    <div className="mt-4 h-10 w-2/3 bg-line/80" />
    <div className="mt-6 h-4 w-full bg-line/60" />
    <div className="mt-3 h-4 w-4/5 bg-line/60" />
    <div className="mt-8 grid gap-4 sm:grid-cols-3">
      <div className="h-28 border border-line/60 bg-surface/60" />
      <div className="h-28 border border-line/60 bg-surface/60" />
      <div className="h-28 border border-line/60 bg-surface/60" />
    </div>
    <p className="sr-only">正在加载档案…</p>
  </div>;
}
