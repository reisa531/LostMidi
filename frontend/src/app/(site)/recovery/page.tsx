import Link from "next/link";
import type { Metadata } from "next";
import { ApiError } from "@/lib/api/client";
import { CatalogQueryError, getCatalogEntries, getCatalogOverview, readCatalogQuery, type SearchParams } from "@/lib/api/catalog";
import { Unavailable } from "@/components/archive";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { CatalogFilters, CatalogPagination, CatalogTable, DataNote, InvalidQuery, PageHeader, StatusSummary } from "@/components/catalog/ui";
import { jsonLd, pageMetadata, siteOrigin } from "@/lib/seo";
import { collectionPageSchema } from "@/lib/schema";
import { formatNumber } from "@/lib/i18n/config";
import { getServerI18n } from "@/lib/i18n/server";

export const dynamic = "force-dynamic";

export async function generateMetadata({ searchParams }: { searchParams: Promise<SearchParams> }): Promise<Metadata> {
  const [params, { locale, t }] = await Promise.all([searchParams, getServerI18n()]);
  const filtered = Boolean(params.status || params.person || params.source || params.missing || params.sort || (params.page && params.page !== "1"));
  return pageMetadata({
    title: t.recovery.metaTitle,
    description: t.recovery.metaDesc,
    path: "/recovery",
    keywords: ["Lost MIDI", "Lost Media", t.recovery.metaTitle],
    noIndex: filtered,
    locale,
  });
}

export default async function RecoveryPage({ searchParams }: { searchParams: Promise<SearchParams> }) {
  const { locale, t } = await getServerI18n();
  let query;
  try { query = readCatalogQuery(await searchParams); } catch (error) {
    if (error instanceof CatalogQueryError) return <InvalidQuery path="/recovery" locale={locale} />;
    throw error;
  }
  let data;
  try { data = await Promise.all([getCatalogOverview(), getCatalogEntries(query)]); } catch (error) {
    if (error instanceof ApiError) return <Unavailable locale={locale} />;
    throw error;
  }
  const [overview, entries] = data;
  const structuredData = collectionPageSchema({
    origin: siteOrigin() ?? undefined,
    path: "/recovery",
    name: t.recovery.metaTitle,
    description: t.recovery.metaDesc,
    items: entries.data.map(entry => ({ name: entry.title, path: `/midis/${entry.slug}` })),
  });

  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(structuredData) }} />
    <Breadcrumbs locale={locale} items={[{ name: t.common.home, path: "/" }, { name: t.recovery.title, path: "/recovery" }]} />
    <PageHeader eyebrow={t.recovery.eyebrow} title={t.recovery.title} description={t.recovery.description} />
    <section aria-label={t.recovery.statsAria}><StatusSummary stats={overview.stats} active={query.status} query={query} locale={locale} /></section>
    <aside className="mb-7 mt-4 border border-line border-l-4 border-l-accent bg-surface px-5 py-4 text-xs leading-6 text-muted shadow-xs">
      <p className="mb-1 font-semibold text-foreground">{t.recovery.noteTitle}</p>
      <p>{t.recovery.noteBody}</p>
      <DataNote locale={locale} />
    </aside>
    <section aria-labelledby="recovery-list">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <h2 id="recovery-list" className="font-serif text-xl font-bold">{t.recovery.listHeading}</h2>
        <span className="font-mono text-xs text-muted">{t.recovery.matchedCount(formatNumber(entries.pagination.total, locale))}</span>
      </div>
      {(query.person || query.source || query.missing) && <p className="mb-4 text-xs leading-6 text-muted [overflow-wrap:anywhere]">{t.catalog.currentScope}{[query.person && t.catalog.personIdLabel(query.person), query.source && t.catalog.sourceLabel(query.source), query.missing === "author" && t.catalog.missingAuthor, query.missing === "source" && t.catalog.missingSource].filter(Boolean).join(" · ")}<Link href="/recovery" className="archive-link ml-3">{t.catalog.clearAllFilters}</Link></p>}
      <CatalogFilters path="/recovery" query={query} locale={locale} />
      <CatalogTable entries={entries.data} caption={t.recovery.tableCaption} locale={locale} />
      <CatalogPagination pagination={entries.pagination} path="/recovery" query={query} label={t.recovery.paginationAria} locale={locale} />
    </section>
  </>;
}
