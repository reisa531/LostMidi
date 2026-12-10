import Link from "next/link";
import { Section } from "@/components/archive";
import { catalogHref, getCatalogEntries, type CatalogQuery } from "@/lib/api/catalog";
import { ApiError } from "@/lib/api/client";
import { getServerI18n } from "@/lib/i18n/server";

export async function PersonWorks({ filter, publicId, page }: {
  filter: Pick<CatalogQuery, "person" | "source">;
  publicId: string;
  page: number;
}) {
  const { t } = await getServerI18n();
  const catalogUrl = catalogHref("/midis", filter);
  let works;
  try {
    works = await getCatalogEntries({ ...filter, page, pageSize: 20, sort: "updated" }, { cache: "bypass" });
  } catch (error) {
    if (!(error instanceof ApiError)) throw error;
    return <Section id="related-works" title={t.people.relatedWorks}>
      <p className="text-muted">{t.people.worksUnavailable}</p>
      <Link href={catalogUrl} className="archive-link">{filter.source ? t.people.worksSourceCatalogLink : t.people.worksPersonCatalogLink}</Link>
    </Section>;
  }

  const pages = Math.max(1, Math.ceil(works.pagination.total / works.pagination.pageSize));
  const href = (value: number) => `/people/${publicId}${value === 1 ? "" : `?worksPage=${value}`}#related-works`;

  return <Section id="related-works" title={t.people.relatedWorks}>
    {filter.source && <p className="text-sm text-muted">{t.people.worksSourceNote}</p>}
    {works.data.length ? <ul className="space-y-3">{works.data.map(work => {
      const year = work.estimated_year ?? work.estimated_date?.slice(0, 4);
      return <li key={work.id} className="break-words">
        <Link href={`/midis/${work.slug}`} className="archive-link">{work.title}</Link>
        <span className="text-muted"> · {year ? t.common.eraApproxYear(year) : t.common.eraUnknown} · {work.sources.join(t.listSep) || t.common.sourcePending}</span>
      </li>;
    })}</ul> : <p className="text-muted">{works.pagination.total ? t.people.worksEmptyPage : filter.source ? t.people.worksEmptySource : t.people.worksEmptyCredits}</p>}
    {(pages > 1 || page > 1) && <nav aria-label={t.people.worksPaginationAria} className="flex flex-wrap items-center gap-4 text-xs">
      {page <= pages && <span className="text-muted">{t.common.pageOf(page, pages)}</span>}
      {page > 1 && <a href={href(1)} className="archive-link">{t.common.firstPage}</a>}
      {page > 2 && page <= pages && <a href={href(page - 1)} className="archive-link" rel="prev">{t.common.prevPage}</a>}
      {page < pages && <a href={href(page + 1)} className="archive-link" rel="next">{t.common.nextPage}</a>}
    </nav>}
  </Section>;
}
