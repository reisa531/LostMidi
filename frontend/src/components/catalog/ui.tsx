import { CatalogFileAccess, CatalogFileCell } from "./file-cell";
import Link from "next/link";
import { Credits, Status, dateLabel } from "@/components/archive";
import { archiveStates, catalogHref, type CatalogPath, type UrlQuery } from "@/lib/api/catalog";
import type { ArchiveStatus, CatalogEntry, CatalogPagination as PaginationData, CatalogOverview } from "@/lib/api/types";
import { formatNumber, type Locale } from "@/lib/i18n/config";
import { getMessages } from "@/lib/i18n/messages";

export const primaryLink = "min-h-11 inline-flex items-center justify-center rounded-lg bg-accent px-4 py-2.5 text-sm font-medium text-white transition hover:bg-foreground";
export const secondaryLink = "min-h-11 inline-flex items-center justify-center rounded-lg border border-line bg-surface px-4 py-2.5 text-sm font-medium text-accent transition hover:border-accent hover:bg-white";

export function CatalogStatus({ status, locale = "zh" }: { status: ArchiveStatus; locale?: Locale }) {
  return <Status status={status} locale={locale} />;
}

export function PageHeader({ title, description, eyebrow, action }: { title: string; description: string; eyebrow?: string; action?: React.ReactNode }) {
  return <header className="catalog-heading">
    <div className="min-w-0 max-w-2xl">
      {eyebrow && <p className="eyebrow mb-2">{eyebrow}</p>}
      <h1 className="mb-3 font-serif text-3xl tracking-tight sm:text-4xl">{title}</h1>
      <p className="text-sm leading-7 text-muted">{description}</p>
    </div>
    {action}
  </header>;
}

export function MetricGrid({ items, locale = "zh" }: { items: { label: string; value: number; note: string; href?: string }[]; locale?: Locale }) {
  const t = getMessages(locale);
  return <dl className={`metric-grid grid grid-cols-2 ${items.length > 4 ? "lg:grid-cols-6 sm:grid-cols-3" : items.length === 3 ? "sm:grid-cols-3" : "lg:grid-cols-4"}`}>
    {items.map(item => <div key={item.label} className="min-w-0 px-4 py-4 sm:px-5 sm:py-5">
      <dt className="text-xs font-medium text-muted">{item.label}</dt>
      <dd className="my-2 font-serif text-3xl font-bold tracking-tight text-accent tabular-nums [overflow-wrap:anywhere]">
        {item.href ? <Link href={item.href} className="hover:underline" aria-label={t.common.viewDetailsAria(item.label, item.value)}>{formatNumber(item.value, locale)}</Link> : formatNumber(item.value, locale)}
      </dd>
      <dd className="text-xs leading-5 text-muted">{item.note}</dd>
    </div>)}
  </dl>;
}

export function OverviewMetrics({ stats, locale = "zh" }: { stats: CatalogOverview["stats"]; locale?: Locale }) {
  const t = getMessages(locale);
  return <MetricGrid locale={locale} items={[
    { label: t.home.statMidis, value: stats.entries, note: t.catalog.metricMidisNote, href: "/midis" },
    { label: t.nav.people, value: stats.people, note: t.catalog.metricPeopleNote, href: "/people" },
    { label: t.home.statSources, value: stats.sources, note: t.catalog.metricSourcesNote, href: "/map?by=source" },
    { label: t.catalog.metricFilesLabel, value: stats.files, note: t.catalog.metricFilesNote },
  ]} />;
}

export function DataNote({ locale = "zh" }: { locale?: Locale }) {
  return <p className="text-xs leading-6 text-muted">{getMessages(locale).common.dataNote}</p>;
}

export function EmptyState({ title, description, action, locale = "zh" }: { title?: string; description?: string; action?: React.ReactNode; locale?: Locale }) {
  const t = getMessages(locale);
  return <div className="rounded-xl border border-dashed border-line bg-surface/80 px-6 py-10 text-center">
    <p className="font-serif text-lg font-semibold text-foreground">{title ?? t.common.emptyTitle}</p>
    <p className="mx-auto mt-2 max-w-lg text-sm leading-7 text-muted">{description ?? t.common.emptyDesc}</p>
    {action && <div className="mt-5 text-sm">{action}</div>}
  </div>;
}

export function InvalidQuery({ path, locale = "zh" }: { path: CatalogPath; locale?: Locale }) {
  const t = getMessages(locale);
  return <div role="alert"><EmptyState locale={locale} title={t.common.invalidQueryTitle} description={t.common.invalidQueryDesc} action={<Link className="archive-link" href={path}>{t.common.resetFilters}</Link>} /></div>;
}

export function CatalogFilters({ path, query, locale = "zh" }: { path: CatalogPath; query: UrlQuery; locale?: Locale }) {
  const t = getMessages(locale);
  const preserved = Object.entries(query).filter(([key, value]) => value !== undefined && !["page", "status", "sort"].includes(key));
  const reset = { ...query, page: undefined, status: undefined, sort: undefined };
  const controlClass = "w-full min-w-0 rounded-lg border border-line bg-white px-3 py-2.5 text-sm text-foreground focus:outline-2 focus:outline-offset-2 focus:outline-accent sm:w-auto";
  return <form key={`${query.status ?? "all"}-${query.sort}`} action={path} method="get" aria-label={t.catalog.filterFormAria} className="mb-5 flex flex-wrap items-end gap-3 rounded-xl border border-line bg-surface p-4">
    {preserved.map(([key, value]) => <input key={key} type="hidden" name={key} value={String(value)} />)}
    <label className="min-w-0 flex-1 space-y-1.5 sm:flex-none"><span className="block text-xs font-medium text-muted">{t.catalog.statusFilter}</span><select name="status" defaultValue={query.status ?? ""} className={controlClass}><option value="">{t.catalog.allStatuses}</option>{archiveStates.map(state => <option key={state.value} value={state.value}>{t.status[state.value].label}</option>)}</select></label>
    <label className="min-w-0 flex-1 space-y-1.5 sm:flex-none"><span className="block text-xs font-medium text-muted">{t.catalog.sortLabel}</span><select name="sort" defaultValue={query.sort ?? "updated"} className={controlClass}><option value="updated">{t.catalog.sortUpdated}</option><option value="title">{t.catalog.sortTitle}</option></select></label>
    <button type="submit" className={primaryLink}>{t.catalog.applyFilters}</button>
    <Link href={catalogHref(path, reset)} className="px-2 py-2.5 text-xs text-muted hover:text-accent hover:underline">{t.catalog.resetSortStatus}</Link>
  </form>;
}

function catalogEra(entry: CatalogEntry, locale: Locale) {
  const t = getMessages(locale);
  if (entry.estimated_date) return t.common.eraApproxDate(entry.estimated_date);
  return entry.estimated_year === null ? t.common.eraUnknown : t.common.eraApproxYear(entry.estimated_year);
}

function fileCell(entry: CatalogEntry) {
  return <CatalogFileCell id={entry.id} slug={entry.slug} title={entry.title}
    hasFiles={entry.file_count > 0} hasPublicDownload={entry.downloadable_file_count > 0} />;
}

export function CatalogTable({ entries, caption, locale = "zh" }: { entries: CatalogEntry[]; caption?: string; locale?: Locale }) {
  const t = getMessages(locale);
  const tableCaption = caption ?? t.catalog.tableCaption;
  if (!entries.length) return <EmptyState locale={locale} description={t.catalog.tableEmpty} />;
  return <CatalogFileAccess>
    <ul aria-label={tableCaption} className="space-y-3 md:hidden">{entries.map(entry => <li key={entry.id} className="min-w-0 rounded-xl border border-line bg-surface p-4 shadow-xs transition hover:border-accent">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <Link href={`/midis/${entry.slug}`} className="break-words font-serif text-lg font-semibold text-foreground underline-offset-4 hover:text-accent hover:underline">{entry.title}</Link>
          <p className="mt-1 font-mono text-xs text-muted">{catalogEra(entry, locale)}</p>
        </div>
        <CatalogStatus status={entry.archive_status} locale={locale} />
      </div>
      <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3 border-t border-line pt-3.5 text-xs leading-5">
        <div className="min-w-0"><dt className="text-muted">{t.catalog.colCredits}</dt><dd className="mt-1 break-words"><Credits credits={entry.credits} locale={locale} /></dd></div>
        <div className="min-w-0"><dt className="text-muted">{t.catalog.colSources}</dt><dd className="mt-1 break-words">{entry.sources.length ? entry.sources.map((source, index) => <span key={`${source}-${index}`}><Link className="underline decoration-line underline-offset-4 hover:text-accent" href={catalogHref("/map", { by: "source", group: source })}>{source}</Link>{index < entry.sources.length - 1 ? t.listSep : ""}</span>) : t.common.sourcePendingShort}</dd></div>
        <div className="col-span-2 min-w-0 border-t border-line/60 pt-2.5"><dt className="text-muted">{t.catalog.colFiles}</dt><dd className="mt-1">{fileCell(entry)}</dd></div>
      </dl>
    </li>)}</ul>
    <div role="region" aria-label={tableCaption} className="hidden min-w-0 max-w-full overflow-x-auto rounded-xl border border-line bg-surface shadow-xs md:block">
      <table className="w-full min-w-[760px] table-fixed text-left text-sm">
        <caption className="sr-only">{t.catalog.tableCaptionDetail(tableCaption)}</caption>
        <thead className="border-b-2 border-foreground/80 bg-wash text-xs text-muted">
          <tr>
            <th scope="col" className="w-[28%] px-5 py-3.5 font-semibold">{t.catalog.colWorkEra}</th>
            <th scope="col" className="w-[20%] px-4 py-3.5 font-semibold">{t.catalog.colCredits}</th>
            <th scope="col" className="w-[20%] px-4 py-3.5 font-semibold">{t.catalog.colSources}</th>
            <th scope="col" className="w-[15%] px-4 py-3.5 font-semibold">{t.catalog.colStatus}</th>
            <th scope="col" className="w-[17%] px-4 py-3.5 font-semibold">{t.catalog.colFiles}</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-line/80">{entries.map(entry => <tr key={entry.id} className="align-top transition hover:bg-white/80">
          <th scope="row" className="px-5 py-4 text-left font-normal [overflow-wrap:anywhere]">
            <Link href={`/midis/${entry.slug}`} className="font-serif text-[1.05rem] font-semibold text-foreground hover:text-accent hover:underline">{entry.title}</Link>
            <p className="mt-1.5 font-mono text-xs leading-5 text-muted">{catalogEra(entry, locale)}</p>
          </th>
          <td className="px-4 py-4 text-xs leading-5 [overflow-wrap:anywhere]"><Credits credits={entry.credits} locale={locale} /></td>
          <td className="px-4 py-4 text-xs leading-6 [overflow-wrap:anywhere]">{entry.sources.length ? <ul className="space-y-1">{entry.sources.map(source => <li key={source}><Link className="text-muted underline decoration-line underline-offset-4 hover:text-accent" href={catalogHref("/map", { by: "source", group: source })}>{source}</Link></li>)}</ul> : <span className="text-muted">{t.common.sourcePending}</span>}</td>
          <td className="px-4 py-4"><CatalogStatus status={entry.archive_status} locale={locale} /></td>
          <td className="px-4 py-4 text-xs leading-6 tabular-nums">{fileCell(entry)}</td>
        </tr>)}</tbody>
      </table>
    </div>
  </CatalogFileAccess>;
}

export function CatalogPagination({ pagination, path, query, pageKey = "page", label, locale = "zh" }: { pagination: PaginationData; path: CatalogPath; query: UrlQuery; pageKey?: "page" | "groupPage"; label?: string; locale?: Locale }) {
  const t = getMessages(locale);
  const pages = Math.max(1, Math.ceil(pagination.total / pagination.pageSize));
  const page = pagination.page;
  const btnClass = "inline-flex min-h-9 items-center border border-line bg-surface px-3 py-1.5 font-medium text-foreground transition hover:border-accent hover:text-accent";
  return <nav aria-label={label ?? t.common.archivePagination} className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-4 text-xs">
    <p className="font-mono text-muted">{t.common.paginationSummary(formatNumber(pagination.total, locale), page, pages)}</p>
    <div className="flex flex-wrap gap-2">
      {page > 1 && <Link className={btnClass} href={catalogHref(path, { ...query, [pageKey]: 1 })}>{t.common.firstPage}</Link>}
      {page > 1 && <Link rel="prev" className={btnClass} href={catalogHref(path, { ...query, [pageKey]: page - 1 })}>{t.common.prevPage}</Link>}
      {page < pages && <Link rel="next" className={btnClass} href={catalogHref(path, { ...query, [pageKey]: page + 1 })}>{t.common.nextPage}</Link>}
    </div>
  </nav>;
}

export function EntryActivity({ entries, admin = false, empty, locale = "zh" }: { entries: CatalogEntry[]; admin?: boolean; empty: string; locale?: Locale }) {
  const t = getMessages(locale);
  if (!entries.length) return <p className="py-6 text-sm leading-7 text-muted">{empty}</p>;
  return <ul className="activity-list">{entries.map(entry => <li key={entry.id}>
    <div className="activity-record">
      <time dateTime={entry.updated_at}>{dateLabel(entry.updated_at, locale)}</time>
      <div className="min-w-0">
        <Link href={admin ? `/admin/midis/${entry.id}/edit` : `/midis/${entry.slug}`}>{entry.title}</Link>
        <p>{entry.credits.map(credit => credit.display_name).join(t.listSep) || t.common.authorPendingShort} · {entry.file_count ? t.catalog.fileCount(entry.file_count) : t.catalog.noFilesShort}</p>
      </div>
    </div>
    <CatalogStatus status={entry.archive_status} locale={locale} />
  </li>)}</ul>;
}

const statusBarColors: Record<ArchiveStatus, string> = {
  archived: "bg-[#2d553a]",
  verifying: "bg-[#8c5c12]",
  lost: "bg-[#903423]",
};

export function StatusSummary({ stats, active, query = {}, locale = "zh" }: { stats: CatalogOverview["stats"]; active?: ArchiveStatus; query?: UrlQuery; locale?: Locale }) {
  const t = getMessages(locale);
  const total = Math.max(1, stats.entries);
  return <div className="grid gap-3 sm:grid-cols-3">{archiveStates.map(state => {
    const count = stats.statuses[state.value];
    const pct = stats.entries > 0 ? Math.round((count / total) * 100) : 0;
    return <Link key={state.value} href={catalogHref("/recovery", { ...query, status: state.value, page: undefined })} aria-current={active === state.value ? "true" : undefined} className={`group min-w-0 rounded-xl border p-4 shadow-xs transition hover:border-accent sm:p-5 ${active === state.value ? "border-accent bg-tint" : "border-line bg-surface"}`}>
      <div className="flex items-center justify-between gap-2">
        <CatalogStatus status={state.value} locale={locale} />
        <span className="font-mono text-xs text-muted tabular-nums">{pct}%</span>
      </div>
      <p className="mb-2 mt-3 font-serif text-3xl font-bold text-accent tabular-nums [overflow-wrap:anywhere]">{formatNumber(count, locale)}</p>
      <div className="mb-2.5 h-1.5 w-full overflow-hidden bg-wash" aria-hidden="true">
        <div className={`h-full transition-all ${statusBarColors[state.value]}`} style={{ width: `${pct}%` }} />
      </div>
      <p className="text-xs leading-6 text-muted">{t.status[state.value].description}</p>
    </Link>;
  })}</div>;
}
