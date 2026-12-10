import Link from "next/link";
import { notFound } from "next/navigation";
import { ApiError } from "@/lib/api/client";
import { getMidiArticles, getPersonArticles } from "@/lib/api/articles";
import { EmptyState, PageHeader } from "@/components/catalog/ui";
import type { Metadata } from "next";
import { getServerI18n } from "@/lib/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getServerI18n();
  return { title: t.articles.relatedPageTitle, robots: { index: false, follow: true } };
}
export default async function RelatedArticleDirectory({ searchParams }: { searchParams: Promise<{ kind?: string; id?: string; page?: string }> }) {
  const [{ kind, id, page: rawPage }, { locale, t }] = await Promise.all([searchParams, getServerI18n()]);
  if ((kind !== "midi" && kind !== "person") || !id || !/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/.test(id)) notFound();
  const page = rawPage && /^[1-9]\d{0,5}$/.test(rawPage) ? Number(rawPage) : 1;
  const href = (next: number) => `/articles/related?kind=${kind}&id=${id}&page=${next}`;
  let result;
  try { result = kind === "midi" ? await getMidiArticles(id, page) : await getPersonArticles(id, page); }
  catch (error) { if (error instanceof ApiError) return <EmptyState locale={locale} title={t.articles.relatedUnavailable} description={t.common.unavailableDesc} action={<Link href="/articles" className="archive-link">{t.articles.browseArticles}</Link>} />; throw error; }
  return <><PageHeader title={t.articles.relatedPageTitle} description={t.articles.relatedCountDesc(result.total, kind)} />
    {result.data.length ? <ul className="space-y-3">{result.data.map(article => <li key={article.id} className="rounded-lg border border-line bg-white/70 p-4"><Link href={`/articles/${article.id}`} className="archive-link font-medium">{article.title}</Link><p className="mt-2 text-xs text-muted">{article.updated_at.slice(0, 10)} · {article.author_username}</p></li>)}</ul>
      : <EmptyState locale={locale} title={page > 1 ? t.articles.relatedPageOutOfRange : t.articles.relatedEmpty} action={<Link href={page > 1 ? href(1) : "/articles"} className="archive-link">{page > 1 ? t.common.firstPage : t.articles.browseArticles}</Link>} />}
    <nav aria-label={t.articles.relatedPaginationAria} className="mt-5 flex gap-5 text-sm">{page > 1 && <Link href={href(page - 1)} className="archive-link">{t.common.prevPage}</Link>}{page * result.pageSize < result.total && <Link href={href(page + 1)} className="archive-link">{t.common.nextPage}</Link>}</nav>
  </>;
}
