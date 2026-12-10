import { ArchiveSearch } from "@/components/archive-search";
import Link from "next/link";
import type { Metadata } from "next";
import { ApiError } from "@/lib/api/client";
import { getCatalogEntries, getCatalogPeople, type SearchParams } from "@/lib/api/catalog";
import { getPersonById } from "@/lib/api/person";
import type { CatalogEntries, CatalogPeople } from "@/lib/api/types";
import { Unavailable } from "@/components/archive";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { EmptyState, PageHeader } from "@/components/catalog/ui";
import { pageMetadata } from "@/lib/seo";
import { getServerI18n } from "@/lib/i18n/server";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const { locale, t } = await getServerI18n();
  return pageMetadata({
    title: t.search.metaTitle,
    description: t.search.metaDesc,
    path: "/search",
    noIndex: true,
    locale,
  });
}

export default async function SearchPage({ searchParams }: { searchParams: Promise<SearchParams> }) {
  const [raw, { locale, t }] = await Promise.all([searchParams, getServerI18n()]);
  const rawQ = raw.q;
  const q = rawQ === "" ? undefined : rawQ;
  const pageRaw = raw.page;
  const midiPageRaw = raw.midiPage ?? pageRaw;
  const peoplePageRaw = raw.peoplePage ?? pageRaw;
  const personId = raw.person;
  if ((q !== undefined && (typeof q !== "string" || !q.trim() || new TextEncoder().encode(q).length > 200)) ||
      (personId !== undefined && (typeof personId !== "string" || !/^[1-9]\d{0,18}$/.test(personId) || BigInt(personId) > BigInt("9223372036854775807"))) ||
      ([pageRaw, midiPageRaw, peoplePageRaw].some(value => value !== undefined && (typeof value !== "string" || !/^[1-9]\d*$/.test(value) || Number(value) > 1000000))))
    return <EmptyState locale={locale} title={t.search.invalidTitle} description={t.search.invalidDesc} action={<Link href="/search" className="archive-link">{t.search.resetSearch}</Link>} />;
  const midiPage = midiPageRaw === undefined ? 1 : Number(midiPageRaw);
  const peoplePage = peoplePageRaw === undefined ? 1 : Number(peoplePageRaw);
  let entries: CatalogEntries | undefined;
  let people: CatalogPeople | undefined;
  let selectedPerson: Awaited<ReturnType<typeof getPersonById>> | undefined;
  if (q || personId) {
    try {
      if (personId) {
        [entries, selectedPerson] = await Promise.all([
          getCatalogEntries({ page: midiPage, pageSize: 10, sort: "updated", person: personId, q }), getPersonById(personId),
        ]);
      } else [entries, people] = await Promise.all([
        getCatalogEntries({ page: midiPage, pageSize: 10, sort: "updated", q }), getCatalogPeople({ page: peoplePage, pageSize: 10, q }),
      ]);
    } catch (error) {
      if (error instanceof ApiError && error.status === 404) return <EmptyState locale={locale} title={t.search.personNotFoundTitle} description={t.search.personNotFoundDesc} action={<Link href="/people" className="archive-link">{t.search.browsePeople}</Link>} />;
      if (error instanceof ApiError) return <Unavailable locale={locale} />;
      throw error;
    }
  }
  const midiPages = Math.max(1, Math.ceil((entries?.pagination.total ?? 0) / 10));
  const peoplePages = Math.max(1, Math.ceil((people?.pagination.total ?? 0) / 10));
  const href = (kind: "midiPage" | "peoplePage", nextPage: number) => `/search?${new URLSearchParams({ ...(q ? { q } : {}), ...(personId ? { person: personId } : {}), midiPage: String(kind === "midiPage" ? nextPage : midiPage), ...(!personId ? { peoplePage: String(kind === "peoplePage" ? nextPage : peoplePage) } : {}) })}`;
  const btnClass = "inline-flex min-h-9 items-center border border-line bg-surface px-3 py-1.5 text-xs font-medium text-foreground transition hover:border-accent hover:text-accent";

  return <>
    <Breadcrumbs locale={locale} items={[{ name: t.common.home, path: "/" }, { name: t.nav.siteSearch, path: "/search" }]} />
    <PageHeader eyebrow={t.search.eyebrow} title={t.search.title} description={t.search.description} />
    <div className="mb-8 max-w-3xl"><ArchiveSearch key={JSON.stringify([personId, q])} query={q} person={personId} /></div>
    {!q && !personId ? <EmptyState locale={locale} title={t.search.promptTitle} description={t.search.promptDesc} /> : <>
      {personId && selectedPerson && <p className="mb-4 border border-line border-l-4 border-l-accent bg-surface p-3.5 text-sm shadow-xs">{t.search.personFilterLabel}<strong>{selectedPerson.person.display_name}</strong> {q && t.search.keywordLabel(q)} <Link className="archive-link ml-3 text-xs" href={q ? `/search?q=${encodeURIComponent(q)}` : "/search"}>{t.search.clearPersonFilter}</Link></p>}
      {!personId && q && <p className="mb-6 text-sm text-muted">{t.search.resultsFor(q)}</p>}
      <section className="mb-9"><h2 className="mb-3 font-serif text-xl font-bold">{t.search.worksHeading} <span className="font-mono text-sm font-normal text-muted">({entries?.pagination.total ?? 0})</span></h2>
        {entries?.data.length ? <ul className="divide-y divide-line border border-line bg-surface px-5 shadow-xs">{entries.data.map(entry => <li key={entry.id} className="py-4"><Link className="font-serif text-lg font-semibold transition hover:text-accent hover:underline" href={`/midis/${entry.slug}`}>{entry.title}</Link><p className="mt-1 font-mono text-xs text-muted">{entry.slug} · {entry.credits.map(item => item.display_name).join(t.listSep) || t.common.authorPendingShort}</p></li>)}</ul> : <EmptyState locale={locale} title={midiPage > midiPages ? t.search.worksPageOutOfRange : t.search.noMatchingWorks} action={midiPage > midiPages ? <Link className="archive-link" href={href("midiPage", 1)}>{t.search.backWorksFirst}</Link> : undefined} />}
        {midiPages > 1 && <nav aria-label={t.search.worksPaginationAria} className="mt-4 flex items-center justify-between text-xs">{midiPage > 1 ? <Link rel="prev" className={btnClass} href={href("midiPage", midiPage - 1)}>{t.common.prevPage}</Link> : <span />}<span className="font-mono text-muted">{t.common.pageOf(midiPage, midiPages)}</span>{midiPage < midiPages ? <Link rel="next" className={btnClass} href={href("midiPage", midiPage + 1)}>{t.common.nextPage}</Link> : <span />}</nav>}
      </section>
      {!personId && <section><h2 className="mb-3 font-serif text-xl font-bold">{t.search.peopleHeading} <span className="font-mono text-sm font-normal text-muted">({people?.pagination.total ?? 0})</span></h2>
        {people?.data.length ? <ul className="divide-y divide-line border border-line bg-surface px-5 shadow-xs">{people.data.map(person => <li key={person.id} className="py-4"><Link className="font-serif text-lg font-semibold transition hover:text-accent hover:underline" href={`/people/${person.public_id}`}>{person.display_name}</Link><p className="mt-1 text-xs text-muted">{t.people.aliasesLabel}{person.aliases.join(" / ") || t.people.aliasesEmpty} · <span className="font-mono">{t.people.worksCount(person.midi_count)}</span></p></li>)}</ul> : <EmptyState locale={locale} title={peoplePage > peoplePages ? t.search.peoplePageOutOfRange : t.search.noMatchingPeople} action={peoplePage > peoplePages ? <Link className="archive-link" href={href("peoplePage", 1)}>{t.search.backPeopleFirst}</Link> : undefined} />}
        {peoplePages > 1 && <nav aria-label={t.search.peoplePaginationAria} className="mt-4 flex items-center justify-between text-xs">{peoplePage > 1 ? <Link rel="prev" className={btnClass} href={href("peoplePage", peoplePage - 1)}>{t.common.prevPage}</Link> : <span />}<span className="font-mono text-muted">{t.common.pageOf(peoplePage, peoplePages)}</span>{peoplePage < peoplePages ? <Link rel="next" className={btnClass} href={href("peoplePage", peoplePage + 1)}>{t.common.nextPage}</Link> : <span />}</nav>}
      </section>}
    </>}
  </>;
}
