import Link from "next/link";
import type { Metadata } from "next";
import { ApiError } from "@/lib/api/client";
import { CatalogQueryError, catalogHref, getCatalogEntries, getCatalogGroups, mapEntryQuery, readMapQuery, type SearchParams } from "@/lib/api/catalog";
import { Unavailable } from "@/components/archive";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { CatalogFilters, CatalogPagination, CatalogTable, DataNote, EmptyState, InvalidQuery, PageHeader } from "@/components/catalog/ui";
import { MapGroupList } from "@/components/map-group-list";
import { getPersonById } from "@/lib/api/person";
import { jsonLd, pageMetadata, siteOrigin } from "@/lib/seo";
import { collectionPageSchema } from "@/lib/schema";
import { formatNumber } from "@/lib/i18n/config";
import { getServerI18n } from "@/lib/i18n/server";

export const dynamic = "force-dynamic";

export async function generateMetadata({ searchParams }: { searchParams: Promise<SearchParams> }): Promise<Metadata> {
  const [params, { locale, t }] = await Promise.all([searchParams, getServerI18n()]);
  const filtered = Boolean(params.group || params.missing || params.status || params.sort || (params.page && params.page !== "1") || (params.groupPage && params.groupPage !== "1"));
  return pageMetadata({
    title: t.map.metaTitle,
    description: t.map.metaDesc,
    path: "/map",
    keywords: ["Lost MIDI", t.map.metaTitle],
    noIndex: filtered,
    locale,
  });
}

export default async function MapPage({ searchParams }: { searchParams: Promise<SearchParams> }) {
  const { locale, t } = await getServerI18n();
  let query;
  try { query = readMapQuery(await searchParams); } catch (error) {
    if (error instanceof CatalogQueryError) return <InvalidQuery path="/map" locale={locale} />;
    throw error;
  }
  const selected = query.group !== undefined || query.missing !== undefined;
  let data;
  try {
    data = await Promise.all([
      getCatalogGroups(query.by, query.groupPage),
      selected ? getCatalogEntries(mapEntryQuery(query)) : Promise.resolve(null),
    ]);
  } catch (error) {
    if (error instanceof ApiError) return <Unavailable locale={locale} />;
    throw error;
  }
  const [groups, entries] = data;
  const selectedGroup = groups.data.find(group => query.missing ? group.key === "" : group.key === query.group);
  const personName = entries?.data.flatMap(entry => entry.credits).find(credit => credit.person_id === query.group)?.display_name;
  let selectedPersonName = personName;
  if (query.by === "author" && query.group && !selectedGroup && !selectedPersonName) {
    try { selectedPersonName = (await getPersonById(query.group)).person.display_name; }
    catch { /* Retain the ID label if this person was removed between queries. */ }
  }
  const selectedLabel = query.missing ? (query.by === "author" ? t.catalog.missingAuthor : t.catalog.missingSource) : selectedGroup?.label ?? (query.by === "source" ? query.group : selectedPersonName ?? t.catalog.personIdLabel(query.group ?? ""));
  const clearSelection = { ...query, group: undefined, missing: undefined, page: undefined };
  const structuredData = collectionPageSchema({
    origin: siteOrigin() ?? undefined,
    path: "/map",
    name: t.map.metaTitle,
    description: t.map.metaDesc,
  });

  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(structuredData) }} />
    <Breadcrumbs locale={locale} items={[{ name: t.common.home, path: "/" }, { name: t.nav.map, path: "/map" }]} />
    <PageHeader eyebrow={t.map.eyebrow} title={t.map.title} description={t.map.description} />
    <nav aria-label={t.map.modeAria} className="mb-5 inline-flex max-w-full flex-wrap gap-1 border border-line bg-surface p-1 shadow-xs">
      {(["author", "source"] as const).map(by => <Link key={by} href={catalogHref("/map", { ...query, by, group: undefined, missing: undefined, groupPage: undefined, page: undefined })} aria-current={query.by === by ? "page" : undefined} className={`px-5 py-2.5 text-sm transition ${query.by === by ? "bg-accent font-semibold text-white" : "text-muted hover:bg-wash hover:text-accent"}`}>{by === "author" ? t.map.byAuthor : t.map.bySource}</Link>)}
    </nav>
    <div className="map-browser">
      <section className="group-index" aria-labelledby="group-summary">
        <header><h2 id="group-summary">{query.by === "author" ? t.map.authorIndex : t.map.sourceIndex}</h2><span className="font-mono">{t.map.groupsCount(formatNumber(groups.pagination.total, locale))}</span></header>
        {groups.data.length ? <MapGroupList items={groups.data.map(group => {
          const active = selected && (group.key === "" ? query.missing === query.by : group.key === query.group);
          const href = catalogHref("/map", { ...query, group: group.key || undefined, missing: group.key === "" ? query.by : undefined, page: undefined });
          return {
            key: group.key,
            label: group.label,
            href: `${href}#group-entries`,
            active,
            statsText: t.map.groupStats(group.entries, group.with_files, group.downloadable),
          };
        })} /> : <EmptyState locale={locale} title={t.map.emptyGroupsTitle} description={t.map.emptyGroupsDesc} />}
        <CatalogPagination pagination={groups.pagination} path="/map" query={query} pageKey="groupPage" label={t.map.groupPaginationAria} locale={locale} />
        <details className="mt-4 border-t border-line pt-3 text-xs leading-6 text-muted"><summary className="font-medium text-foreground">{t.map.statsNoteSummary}</summary><p className="mt-1.5">{t.map.statsNoteBody}</p><DataNote locale={locale} /></details>
      </section>
      <section id="group-entries" aria-labelledby="group-title" className="scroll-mt-20">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div className="min-w-0"><p className="eyebrow">{t.map.worksEyebrow}</p><h2 id="group-title" className="mt-1.5 font-serif text-2xl font-bold [overflow-wrap:anywhere]">{selected ? selectedLabel : t.map.selectGroupHeading}</h2></div>
          {selected && <Link className="archive-link text-xs" href={catalogHref("/map", clearSelection)}>{t.map.clearSelection}</Link>}
        </div>
        {entries ? <><CatalogFilters path="/map" query={query} locale={locale} /><p className="mb-3 font-mono text-xs text-muted">{t.map.groupMatched(formatNumber(entries.pagination.total, locale))}</p><CatalogTable entries={entries.data} caption={t.map.groupTableCaption} locale={locale} /><CatalogPagination pagination={entries.pagination} path="/map" query={query} label={t.map.groupWorksPaginationAria} locale={locale} /></> : <EmptyState locale={locale} title={t.map.promptTitle} description={t.map.promptDesc} />}
      </section>
    </div>
  </>;
}
