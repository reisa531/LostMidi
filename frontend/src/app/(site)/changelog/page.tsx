import Link from "next/link";
import type { Metadata } from "next";
import releases from "@/lib/changelog.json";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { pageMetadata } from "@/lib/seo";
import { getServerI18n } from "@/lib/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const { locale, t } = await getServerI18n();
  return pageMetadata({
    title: t.changelog.metaTitle,
    description: t.changelog.metaDesc,
    path: "/changelog",
    keywords: ["Lost MIDI Archive", t.changelog.metaTitle],
    locale,
  });
}

export default async function ChangelogPage() {
  const { locale, t } = await getServerI18n();
  return <article className="reading-page">
    <Breadcrumbs locale={locale} items={[{ name: t.common.home, path: "/" }, { name: t.changelog.title, path: "/changelog" }]} />
    <header className="record-header">
      <p className="eyebrow">RELEASES / CHANGELOG</p>
      <h1 className="my-3 font-serif text-4xl">{t.changelog.title}</h1>
      <p className="leading-8 text-muted">{t.changelog.leadBefore}<span className="font-mono font-semibold text-accent">v{releases[0].version}</span>{t.changelog.leadAfter}</p>
      {t.changelog.originalNote && <p className="mt-2 text-xs text-muted">{t.changelog.originalNote}</p>}
    </header>
    <div className="space-y-4">
      {releases.map((release, index) => <section key={release.version} id={`v${release.version}`} aria-labelledby={`title-${release.version}`} className={`scroll-mt-20 border border-line bg-surface p-5 shadow-xs [overflow-wrap:anywhere] sm:p-6 ${index === 0 ? "border-t-3 border-t-accent" : ""}`}>
        <div className="mb-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
          <Link href={`#v${release.version}`} className="font-mono font-semibold text-accent hover:underline" aria-label={t.changelog.permalinkAria(release.version)}>v{release.version}</Link>
          <time dateTime={release.date} className="font-mono text-xs text-muted">{release.date}</time>
          {index === 0 && <span className="border border-accent/35 bg-tint px-2 py-0.5 font-mono text-[11px] font-medium text-accent">{t.changelog.currentBadge}</span>}
        </div>
        <h2 id={`title-${release.version}`} className="mb-4 font-serif text-xl font-bold sm:text-2xl">{release.title}</h2>
        <ul className="list-disc space-y-2.5 pl-5 text-sm leading-7 text-muted marker:text-accent">
          {release.changes.map((change, i) => <li key={i}>{change}</li>)}
        </ul>
      </section>)}
    </div>
  </article>;
}
