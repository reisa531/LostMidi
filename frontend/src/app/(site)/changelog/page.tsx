import Link from "next/link";
import releases from "@/lib/changelog.json";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "更新日志",
  description: "Lost MIDI Archive 版本更新与功能改进记录。",
  path: "/changelog",
  keywords: ["更新日志", "版本历史", "Lost MIDI Archive"],
});

export default function ChangelogPage() {
  return <article className="reading-page">
    <Breadcrumbs items={[{ name: "首页", path: "/" }, { name: "更新日志", path: "/changelog" }]} />
    <header className="record-header">
      <p className="eyebrow">RELEASES / CHANGELOG</p>
      <h1 className="my-3 font-serif text-4xl">更新日志</h1>
      <p className="leading-8 text-muted">记录档案站每次改进。当前版本 <span className="font-mono font-semibold text-accent">v{releases[0].version}</span>。</p>
    </header>
    <div className="space-y-4">
      {releases.map((release, index) => <section key={release.version} id={`v${release.version}`} aria-labelledby={`title-${release.version}`} className={`scroll-mt-20 border border-line bg-surface p-5 shadow-xs [overflow-wrap:anywhere] sm:p-6 ${index === 0 ? "border-t-3 border-t-accent" : ""}`}>
        <div className="mb-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
          <Link href={`#v${release.version}`} className="font-mono font-semibold text-accent hover:underline" aria-label={`版本 ${release.version} 的永久链接`}>v{release.version}</Link>
          <time dateTime={release.date} className="font-mono text-xs text-muted">{release.date}</time>
          {index === 0 && <span className="border border-accent/35 bg-tint px-2 py-0.5 font-mono text-[11px] font-medium text-accent">当前版本</span>}
        </div>
        <h2 id={`title-${release.version}`} className="mb-4 font-serif text-xl font-bold sm:text-2xl">{release.title}</h2>
        <ul className="list-disc space-y-2.5 pl-5 text-sm leading-7 text-muted marker:text-accent">
          {release.changes.map((change, i) => <li key={i}>{change}</li>)}
        </ul>
      </section>)}
    </div>
  </article>;
}
