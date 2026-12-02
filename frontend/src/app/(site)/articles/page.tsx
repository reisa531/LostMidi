import Link from "next/link";
import type { Metadata } from "next";
import { PageHeader } from "@/components/catalog/ui";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { getArticles } from "@/lib/api/articles";
import { ApiError } from "@/lib/api/client";
import { Unavailable } from "@/components/archive";
import { jsonLd, pageMetadata, siteOrigin } from "@/lib/seo";
import { collectionPageSchema } from "@/lib/schema";

export const dynamic = "force-dynamic";

const description = "围绕早期网络 MIDI 作品、作者生平、历史站点与寻回过程的深度考证文章与资料整理。";

export async function generateMetadata({ searchParams }: { searchParams: Promise<{ page?: string }> }): Promise<Metadata> {
  const raw = (await searchParams).page ?? "1";
  const paginated = raw !== "1";
  return pageMetadata({
    title: "档案文章",
    description,
    path: "/articles",
    keywords: ["MIDI 考证", "网络考古文章", "音乐档案研究", "早期网络历史"],
    noIndex: paginated,
  });
}

export default async function ArticlesPage({ searchParams }: { searchParams: Promise<{ page?: string }> }) {
  const raw = (await searchParams).page ?? "1";
  const page = /^[1-9]\d{0,5}$/.test(raw) ? Number(raw) : 1;
  let result;
  try { result = await getArticles(page); }
  catch (error) { if (error instanceof ApiError) return <Unavailable />; throw error; }

  const structuredData = collectionPageSchema({
    origin: siteOrigin() ?? undefined,
    path: "/articles",
    name: "档案文章",
    description,
    items: result.data.map(article => ({ name: article.title, path: `/articles/${article.id}` })),
  });
  const btnClass = "inline-flex min-h-9 items-center border border-line bg-surface px-3.5 py-1.5 text-xs font-medium text-foreground transition hover:border-accent hover:text-accent";

  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(structuredData) }} />
    <Breadcrumbs items={[{ name: "首页", path: "/" }, { name: "档案文章", path: "/articles" }]} />
    <PageHeader eyebrow="RESEARCH / ARTICLES" title="档案文章" description="围绕 MIDI 作品、作者与来源的考证记录。" />
    {result.data.length ? <ul className="article-directory">{result.data.map(article => <li key={article.id}>
      <Link className="font-serif text-xl sm:text-2xl" href={`/articles/${article.id}`}>{article.title}</Link>
      <p className="font-mono text-xs text-muted">{article.updated_at.slice(0, 10)} · {article.author_username}</p>
    </li>)}</ul> : <p className="border-t border-line py-8 text-muted">{page > 1 ? "本页没有文章。" : "暂无已发布文章。"}</p>}
    <nav className="mt-6 flex flex-wrap items-center gap-2 border-t border-line pt-4" aria-label="文章分页">
      {page > 1 && <Link className={btnClass} href="/articles">第一页</Link>}
      {page > 1 && <Link rel="prev" className={btnClass} href={`/articles?page=${page - 1}`}>← 上一页</Link>}
      {page * result.pageSize < result.total && <Link rel="next" className={btnClass} href={`/articles?page=${page + 1}`}>下一页 →</Link>}
    </nav>
  </>;
}
