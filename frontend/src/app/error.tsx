"use client";
import Link from "next/link";

export default function ErrorPage({ reset }: { reset: () => void }) {
  return <section className="mx-auto flex min-h-[55vh] max-w-3xl flex-col justify-center px-5 py-12">
    <div className="border border-line border-t-4 border-t-accent bg-surface p-8 shadow-xs">
      <p className="eyebrow">SERVICE NOTICE</p>
      <h1 className="mb-4 mt-3 font-serif text-3xl font-bold">页面暂时无法显示</h1>
      <p className="mb-6 text-sm leading-7 text-muted">请稍后重试；若仍异常，可返回档案目录继续浏览。</p>
      <div className="flex flex-wrap gap-4">
        <button className="min-h-11 border border-accent bg-accent px-5 py-2.5 text-sm font-medium text-white transition hover:bg-foreground" onClick={reset}>重试</button>
        <Link className="archive-link self-center text-sm" href="/midis">浏览 MIDI 档案 →</Link>
      </div>
    </div>
  </section>;
}
