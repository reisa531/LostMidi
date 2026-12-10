import Link from "next/link";
import type { Metadata } from "next";
import { PageHeader, PageNav } from "@/components/catalog/ui";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { getArticles } from "@/lib/api/articles";
import { ApiError } from "@/lib/api/client";
import { Unavailable } from "@/components/archive";
import { jsonLd, pageMetadata, siteOrigin } from "@/lib/seo";
import { collectionPageSchema } from "@/lib/schema";
import { formatNumber } from "@/lib/i18n/config";
import { getServerI18n } from "@/lib/i18n/server";
export const dynamic = "force-dynamic";

export async function generateMetadata({ searchParams }: { searchParams: Promise<{ page?: string }> }): Promise<Metadata> {
  const [params, { locale, t }] = await Promise.all([searchParams, getServerI18n()]);
  const raw = params.page ?? "1";
  const paginated = raw !== "1";
  return pageMetadata({
    title: t.articles.metaTitle,
    description: t.articles.metaDesc,
    path: "/articles",
    keywords: ["Lost MIDI", t.articles.metaTitle],
    noIndex: paginated,
    locale,
  });
}

export default async function ArticlesPage({ searchParams }: { searchParams: Promise<{ page?: string }> }) {
  const [params, { locale, t }] = await Promise.all([searchParams, getServerI18n()]);
  const raw = params.page ?? "1";
  const page = /^[1-9]\d{0,5}$/.test(raw) ? Number(raw) : 1;
  let result;
  try { result = await getArticles(page); }
  catch (error) { if (error instanceof ApiError) return <Unavailable locale={locale} />; throw error; }

  const structuredData = collectionPageSchema({
    origin: siteOrigin() ?? undefined,
    path: "/articles",
    name: t.articles.metaTitle,
    description: t.articles.metaDesc,
    items: result.data.map(article => ({ name: article.title, path: `/articles/${article.id}` })),
  });
  const pages = Math.max(1, Math.ceil(result.total / result.pageSize));

  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(structuredData) }} />
    <Breadcrumbs locale={locale} items={[{ name: t.common.home, path: "/" }, { name: t.articles.title, path: "/articles" }]} />
    <PageHeader eyebrow={t.articles.eyebrow} title={t.articles.title} description={t.articles.description} />
    <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
      <p className="font-mono text-xs text-muted">{t.common.paginationSummary(formatNumber(result.total, locale), page, pages)}</p>
    </div>
    {result.data.length ? <ul className="article-directory">{result.data.map(article => <li key={article.id}>
      <Link className="font-serif text-xl sm:text-2xl" href={`/articles/${article.id}`}>{article.title}</Link>
      <p className="font-mono text-xs text-muted">{article.updated_at.slice(0, 10)} · {article.author_username}</p>
    </li>)}</ul> : <p className="border-t border-line py-8 text-muted">{page > 1 ? t.articles.emptyPage : t.articles.emptyAll}</p>}
    <PageNav
      page={page}
      pages={pages}
      total={result.total}
      pageHref={target => target === 1 ? "/articles" : `/articles?page=${target}`}
      label={t.articles.paginationAria}
      locale={locale}
    />
  </>;
}
