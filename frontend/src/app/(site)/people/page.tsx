import Link from "next/link";
import type { Metadata } from "next";
import { ApiError } from "@/lib/api/client";
import { CatalogQueryError, catalogHref, getCatalogPeople, readPeopleQuery, type SearchParams } from "@/lib/api/catalog";
import { Unavailable } from "@/components/archive";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { CatalogPagination, EmptyState, InvalidQuery, PageHeader } from "@/components/catalog/ui";
import { markdownSummary } from "@/components/markdown";
import { PersonAvatar } from "@/components/person-avatar";
import { jsonLd, pageMetadata, siteOrigin } from "@/lib/seo";
import { collectionPageSchema } from "@/lib/schema";
import { formatNumber } from "@/lib/i18n/config";
import { getServerI18n } from "@/lib/i18n/server";

export const dynamic = "force-dynamic";

export async function generateMetadata({ searchParams }: { searchParams: Promise<SearchParams> }): Promise<Metadata> {
  const [params, { locale, t }] = await Promise.all([searchParams, getServerI18n()]);
  const filtered = Boolean(params.q || (params.page && params.page !== "1"));
  return pageMetadata({
    title: t.people.metaTitle,
    description: t.people.metaDesc,
    path: "/people",
    keywords: ["MIDI", "Lost MIDI", t.people.metaTitle],
    noIndex: filtered,
    locale,
  });
}

export default async function PeoplePage({ searchParams }: { searchParams: Promise<SearchParams> }) {
  const { locale, t } = await getServerI18n();
  let query;
  try { query = readPeopleQuery(await searchParams); } catch (error) {
    if (error instanceof CatalogQueryError) return <InvalidQuery path="/people" locale={locale} />;
    throw error;
  }
  let result;
  try { result = await getCatalogPeople(query); } catch (error) {
    if (error instanceof ApiError) return <Unavailable locale={locale} />;
    throw error;
  }
  const structuredData = collectionPageSchema({
    origin: siteOrigin() ?? undefined,
    path: "/people",
    name: t.people.metaTitle,
    description: t.people.metaDesc,
    items: result.data.map(person => ({ name: person.display_name, path: `/people/${person.public_id}` })),
  });

  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(structuredData) }} />
    <Breadcrumbs locale={locale} items={[{ name: t.common.home, path: "/" }, { name: t.people.indexHeading, path: "/people" }]} />
    <PageHeader eyebrow={t.people.eyebrow} title={t.people.title} description={t.people.description} />
    <form method="get" className="mb-6 flex flex-wrap gap-2.5 border border-line bg-surface p-3.5 shadow-xs">
      <input type="search" name="q" defaultValue={query.q ?? ""} maxLength={200} aria-label={t.people.searchAria} placeholder={t.people.searchPlaceholder} className="min-w-0 flex-1 border border-line bg-white px-3.5 py-2.5 text-sm text-foreground" />
      <button className="min-h-11 bg-accent px-5 py-2.5 text-sm font-medium text-white transition hover:bg-foreground">{t.people.searchButton}</button>
      {query.q && <Link href="/people" className="self-center px-2 text-xs text-muted hover:text-accent hover:underline">{t.people.clearSearch}</Link>}
    </form>
    <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
      <h2 className="text-sm font-semibold">{query.q ? t.people.matchHeading(query.q) : t.people.indexHeading}</h2>
      <span className="font-mono text-xs text-muted">{t.people.totalCount(formatNumber(result.pagination.total, locale))}</span>
    </div>
    {result.data.length ? <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{result.data.map(person => <article key={person.id} className="flex min-w-0 flex-col border border-line border-t-2 border-t-line bg-surface p-5 shadow-xs transition hover:border-accent hover:shadow-md [overflow-wrap:anywhere]">
      <div className="mb-4 flex items-center justify-between gap-3">
        <span className="font-mono text-[11px] tracking-wider text-muted">{t.people.recordLabel(person.id)}</span>
        <span className="shrink-0 border border-accent/25 bg-tint px-2.5 py-0.5 font-mono text-xs font-medium text-accent tabular-nums">{t.people.worksCount(person.midi_count)}</span>
      </div>
      <div className="flex items-center gap-4">
        <PersonAvatar avatar={person.avatar} name={person.display_name} size={56} />
        <h3 className="font-serif text-xl font-bold"><Link href={`/people/${person.public_id}`} className="transition hover:text-accent hover:underline">{person.display_name}</Link></h3>
      </div>
      <p className="mt-3 text-xs leading-6 text-muted">{t.people.aliasesLabel}{person.aliases.length ? person.aliases.join(" / ") : t.people.aliasesEmpty}</p>
      <p className="mb-5 mt-2.5 line-clamp-3 text-sm leading-7 text-muted">{markdownSummary(person.summary || person.biography || t.people.fallbackBio, 220)}</p>
      <div className="mt-auto flex flex-wrap justify-between gap-3 border-t border-line pt-3.5 text-xs">
        <Link href={`/people/${person.public_id}`} className="archive-link font-medium">{t.people.viewProfile}</Link>
        <Link href={`/search?person=${encodeURIComponent(person.id)}`} className="text-muted transition hover:text-accent hover:underline">{t.people.relatedWorks}</Link>
        <Link href={catalogHref("/map", { group: person.id })} className="text-muted transition hover:text-accent hover:underline">{t.people.workGroups}</Link>
      </div>
    </article>)}</div> : <EmptyState locale={locale} title={t.people.emptyTitle} description={t.people.emptyDesc} />}
    <CatalogPagination pagination={result.pagination} path="/people" query={query} label={t.people.paginationAria} locale={locale} />
  </>;
}
