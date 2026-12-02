import Link from "next/link";
import type { Metadata } from "next";
import { ApiError } from "@/lib/api/client";
import { CatalogQueryError, getCatalogEntries, readCatalogQuery, type SearchParams } from "@/lib/api/catalog";
import { Unavailable } from "@/components/archive";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { CatalogFilters, CatalogPagination, CatalogTable, InvalidQuery, PageHeader } from "@/components/catalog/ui";
import { jsonLd, pageMetadata, siteOrigin } from "@/lib/seo";
import { collectionPageSchema } from "@/lib/schema";

export const dynamic = "force-dynamic";

const description = "浏览全部早期网络 MIDI 作品目录，按归档状态、作者、历史来源与更新时间筛选，查看文件留存与下载权限。";

export async function generateMetadata({ searchParams }: { searchParams: Promise<SearchParams> }): Promise<Metadata> {
  const params = await searchParams;
  const filtered = Boolean(params.status || params.person || params.source || params.missing || params.sort || (params.page && params.page !== "1"));
  return pageMetadata({
    title: "MIDI 档案目录",
    description,
    path: "/midis",
    keywords: ["MIDI 目录", "早期网络 MIDI", "MIDI 下载", "MIDI 档案", "数字音乐档案"],
    noIndex: filtered,
  });
}

export default async function MidiListPage({ searchParams }: { searchParams: Promise<SearchParams> }) {
  let query;
  try { query = readCatalogQuery(await searchParams); } catch (error) {
    if (error instanceof CatalogQueryError) return <InvalidQuery path="/midis" />;
    throw error;
  }
  let result;
  try { result = await getCatalogEntries(query); } catch (error) {
    if (error instanceof ApiError) return <Unavailable />;
    throw error;
  }
  const grouped = query.person || query.source || query.missing;
  const origin = siteOrigin() ?? undefined;
  const structuredData = collectionPageSchema({
    origin,
    path: "/midis",
    name: "MIDI 档案目录",
    description,
    items: result.data.map(entry => ({ name: entry.title, path: `/midis/${entry.slug}` })),
  });

  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(structuredData) }} />
    <Breadcrumbs items={[{ name: "首页", path: "/" }, { name: "MIDI 目录", path: "/midis" }]} />
    <PageHeader eyebrow="CATALOG / MIDI" title="MIDI 档案" description="在同一目录浏览作品、署名与来源。按归档状态筛选，或从作者与来源分组继续查找。" />
    {grouped && <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border border-line border-l-4 border-l-accent bg-surface p-4 text-sm shadow-xs">
      <p className="min-w-0 [overflow-wrap:anywhere]">当前范围：{[query.person && `人物 ID ${query.person}`, query.source && `来源「${query.source}」`, query.missing === "author" && "未署名", query.missing === "source" && "来源待补"].filter(Boolean).join(" · ")}</p>
      <Link className="archive-link text-xs" href="/midis">清除所有筛选</Link>
    </div>}
    <div className="directory-grid">
      <aside className="directory-filters">
        <h2>筛选目录</h2>
        <CatalogFilters path="/midis" query={query} />
      </aside>
      <div className="min-w-0">
        <div className="mb-3.5 flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="text-sm font-semibold">{grouped || query.status ? "筛选结果" : "全部作品"}</h2>
          <p className="font-mono text-xs text-muted">{result.pagination.total.toLocaleString("zh-CN")} 条档案 · 按{query.sort === "title" ? "作品名称" : "最近更新"}排序</p>
        </div>
        <CatalogTable entries={result.data} />
        <CatalogPagination pagination={result.pagination} path="/midis" query={query} />
      </div>
    </div>
  </>;
}
