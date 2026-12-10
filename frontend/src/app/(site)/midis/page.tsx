import type { Metadata } from "next";
import { ApiError } from "@/lib/api/client";
import { CatalogQueryError, getCatalogEntries, readCatalogQuery, type SearchParams } from "@/lib/api/catalog";
import { Unavailable } from "@/components/archive";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ActiveFilterChips, CatalogFilters, CatalogPagination, CatalogTable, InvalidQuery, PageHeader } from "@/components/catalog/ui";
import { jsonLd, pageMetadata, siteOrigin } from "@/lib/seo";
import { collectionPageSchema } from "@/lib/schema";
import { formatNumber } from "@/lib/i18n/config";
import { getServerI18n } from "@/lib/i18n/server";

export const dynamic = "force-dynamic";

export async function generateMetadata({ searchParams }: { searchParams: Promise<SearchParams> }): Promise<Metadata> {
  const [params, { locale, t }] = await Promise.all([searchParams, getServerI18n()]);
  const filtered = Boolean(params.q || params.status || params.person || params.source || params.missing || params.sort || (params.page && params.page !== "1"));
  return pageMetadata({
    title: t.catalog.metaTitle,
    description: t.catalog.metaDesc,
    path: "/midis",
    keywords: ["MIDI", "Lost MIDI", "MIDI Archive", t.catalog.metaTitle],
    noIndex: filtered,
    locale,
  });
}

export default async function MidiListPage({ searchParams }: { searchParams: Promise<SearchParams> }) {
  const { locale, t } = await getServerI18n();
  let query;
  try { query = readCatalogQuery(await searchParams); } catch (error) {
    if (error instanceof CatalogQueryError) return <InvalidQuery path="/midis" locale={locale} />;
    throw error;
  }
  let result;
  try { result = await getCatalogEntries(query); } catch (error) {
    if (error instanceof ApiError) return <Unavailable locale={locale} />;
    throw error;
  }
  const hasFilter = Boolean(query.q || query.status || query.person || query.source || query.missing);
  const origin = siteOrigin() ?? undefined;
  const structuredData = collectionPageSchema({
    origin,
    path: "/midis",
    name: t.catalog.metaTitle,
    description: t.catalog.metaDesc,
    items: result.data.map(entry => ({ name: entry.title, path: `/midis/${entry.slug}` })),
  });

  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(structuredData) }} />
    <Breadcrumbs locale={locale} items={[{ name: t.common.home, path: "/" }, { name: t.nav.midis, path: "/midis" }]} />
    <PageHeader eyebrow={t.catalog.eyebrow} title={t.catalog.title} description={t.catalog.description} />
    <ActiveFilterChips path="/midis" query={query} locale={locale} />
    <div className="directory-grid">
      <aside className="directory-filters">
        <h2>{t.catalog.filterHeading}</h2>
        <CatalogFilters path="/midis" query={query} locale={locale} />
      </aside>
      <div className="min-w-0">
        <div className="mb-3.5 flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="text-sm font-semibold">{hasFilter ? t.catalog.filteredResults : t.catalog.allWorks}</h2>
          <p className="font-mono text-xs text-muted">{t.catalog.countAndSort(formatNumber(result.pagination.total, locale), query.sort === "title")}</p>
        </div>
        <CatalogTable entries={result.data} locale={locale} />
        <CatalogPagination pagination={result.pagination} path="/midis" query={query} locale={locale} />
      </div>
    </div>
  </>;
}
