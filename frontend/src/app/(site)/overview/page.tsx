import Link from "next/link";
import type { Metadata } from "next";
import { loadOverview } from "@/lib/api/overview";
import { Unavailable } from "@/components/archive";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { EntryActivity, OverviewMetrics, PageHeader, StatusSummary, secondaryLink } from "@/components/catalog/ui";
import { jsonLd, pageMetadata, siteOrigin } from "@/lib/seo";
import { collectionPageSchema } from "@/lib/schema";
import { getServerI18n } from "@/lib/i18n/server";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const { locale, t } = await getServerI18n();
  return pageMetadata({
    title: t.overview.metaTitle,
    description: t.overview.metaDesc,
    path: "/overview",
    keywords: ["Lost MIDI", t.overview.metaTitle],
    locale,
  });
}

export default async function Overview() {
  const [state, { locale, t }] = await Promise.all([loadOverview(), getServerI18n()]);
  if ("unavailable" in state) return <Unavailable locale={locale} />;
  const overview = state.overview;
  const structuredData = collectionPageSchema({
    origin: siteOrigin() ?? undefined,
    path: "/overview",
    name: t.overview.metaTitle,
    description: t.overview.metaDesc,
    items: overview.recent.map(entry => ({ name: entry.title, path: `/midis/${entry.slug}` })),
  });

  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(structuredData) }} />
    <Breadcrumbs locale={locale} items={[{ name: t.common.home, path: "/" }, { name: t.overview.title, path: "/overview" }]} />
    <PageHeader eyebrow={t.overview.eyebrow} title={t.overview.title} description={t.overview.description} action={<Link href="/midis" className={secondaryLink}>{t.overview.browseAllMidis} <span aria-hidden="true" className="ml-3">→</span></Link>} />
    <OverviewMetrics stats={overview.stats} locale={locale} />
    <section className="mb-8 mt-8">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-serif text-xl font-bold">{t.overview.recoveryHeading}</h2>
        <Link href="/recovery" className="archive-link text-xs">{t.overview.viewStatusDetails}</Link>
      </div>
      <StatusSummary stats={overview.stats} locale={locale} />
    </section>
    <div className="grid items-start gap-5 lg:grid-cols-2">
      <section className="min-w-0 border border-line border-t-2 border-t-foreground bg-surface shadow-xs">
        <header className="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-wash/45 px-5 py-4">
          <div><h2 className="font-serif text-xl font-bold">{t.overview.recentHeading}</h2><p className="mt-0.5 text-xs text-muted">{t.overview.recentSub}</p></div>
          <Link href="/midis" className="archive-link text-xs">{t.overview.allArchives}</Link>
        </header>
        <div className="px-5 py-2"><EntryActivity entries={overview.recent} empty={t.overview.recentEmpty} locale={locale} /></div>
      </section>
      <section className="min-w-0 border border-line border-t-2 border-t-accent bg-surface shadow-xs">
        <header className="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-wash/45 px-5 py-4">
          <div><h2 className="font-serif text-xl font-bold">{t.overview.attentionHeading}</h2><p className="mt-0.5 text-xs text-muted">{t.overview.attentionSub}</p></div>
          <Link href="/recovery" className="archive-link text-xs">{t.overview.continueRecovery}</Link>
        </header>
        <div className="px-5 py-2"><EntryActivity entries={overview.needs_attention} empty={t.overview.attentionEmpty} locale={locale} /></div>
      </section>
    </div>
    <aside className="mt-6 flex flex-wrap items-center justify-between gap-4 border border-line border-l-4 border-l-accent bg-surface px-5 py-4 shadow-xs">
      <div className="min-w-0"><h2 className="font-serif text-base font-bold">{t.overview.mapCalloutTitle}</h2><p className="mt-1 text-xs leading-6 text-muted">{t.overview.mapCalloutDesc}</p></div>
      <Link className="archive-link shrink-0 text-sm font-medium" href="/map">{t.overview.openMap}</Link>
    </aside>
  </>;
}
