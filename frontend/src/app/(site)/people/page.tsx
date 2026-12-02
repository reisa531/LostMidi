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

export const dynamic = "force-dynamic";

const description = "收录早期网络 MIDI 作曲者、编曲者与音序制作者，支持按历史昵称检索并追溯关联作品与个人站点。";

export async function generateMetadata({ searchParams }: { searchParams: Promise<SearchParams> }): Promise<Metadata> {
  const params = await searchParams;
  const filtered = Boolean(params.q || (params.page && params.page !== "1"));
  return pageMetadata({
    title: "作者与参与者",
    description,
    path: "/people",
    keywords: ["MIDI 作者", "作曲者", "编曲者", "音序制作", "人物档案", "历史昵称"],
    noIndex: filtered,
  });
}

export default async function PeoplePage({ searchParams }: { searchParams: Promise<SearchParams> }) {
  let query;
  try { query = readPeopleQuery(await searchParams); } catch (error) {
    if (error instanceof CatalogQueryError) return <InvalidQuery path="/people" />;
    throw error;
  }
  let result;
  try { result = await getCatalogPeople(query); } catch (error) {
    if (error instanceof ApiError) return <Unavailable />;
    throw error;
  }
  const structuredData = collectionPageSchema({
    origin: siteOrigin() ?? undefined,
    path: "/people",
    name: "作者与参与者",
    description,
    items: result.data.map(person => ({ name: person.display_name, path: `/people/${person.public_id}` })),
  });

  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(structuredData) }} />
    <Breadcrumbs items={[{ name: "首页", path: "/" }, { name: "人物索引", path: "/people" }]} />
    <PageHeader eyebrow="INDEX / PEOPLE" title="作者与参与者" description="收录作曲者、编曲者与音序制作者，可按历史昵称查找；相关作品数按作品去重。" />
    <form method="get" className="mb-6 flex flex-wrap gap-2.5 border border-line bg-surface p-3.5 shadow-xs">
      <input type="search" name="q" defaultValue={query.q ?? ""} maxLength={200} aria-label="搜索人物姓名或历史昵称" placeholder="搜索姓名或历史昵称…" className="min-w-0 flex-1 border border-line bg-white px-3.5 py-2.5 text-sm text-foreground" />
      <button className="min-h-11 bg-accent px-5 py-2.5 text-sm font-medium text-white transition hover:bg-foreground">搜索人物</button>
      {query.q && <Link href="/people" className="self-center px-2 text-xs text-muted hover:text-accent hover:underline">清除搜索</Link>}
    </form>
    <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
      <h2 className="text-sm font-semibold">{query.q ? `“${query.q}”的匹配结果` : "人物索引"}</h2>
      <span className="font-mono text-xs text-muted">共 {result.pagination.total.toLocaleString("zh-CN")} 位</span>
    </div>
    {result.data.length ? <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{result.data.map(person => <article key={person.id} className="flex min-w-0 flex-col border border-line border-t-2 border-t-line bg-surface p-5 shadow-xs transition hover:border-accent hover:shadow-md [overflow-wrap:anywhere]">
      <div className="mb-4 flex items-center justify-between gap-3">
        <span className="font-mono text-[11px] tracking-wider text-muted">档案 #{person.id}</span>
        <span className="shrink-0 border border-accent/25 bg-tint px-2.5 py-0.5 font-mono text-xs font-medium text-accent tabular-nums">{person.midi_count} 部作品</span>
      </div>
      <div className="flex items-center gap-4">
        <PersonAvatar avatar={person.avatar} name={person.display_name} size={56} />
        <h3 className="font-serif text-xl font-bold"><Link href={`/people/${person.public_id}`} className="transition hover:text-accent hover:underline">{person.display_name}</Link></h3>
      </div>
      <p className="mt-3 text-xs leading-6 text-muted">历史昵称：{person.aliases.length ? person.aliases.join(" / ") : "尚未登记"}</p>
      <p className="mb-5 mt-2.5 line-clamp-3 text-sm leading-7 text-muted">{markdownSummary(person.summary || person.biography || "人物资料待补充，已知署名与相关作品保留在人物档案中。", 220)}</p>
      <div className="mt-auto flex flex-wrap justify-between gap-3 border-t border-line pt-3.5 text-xs">
        <Link href={`/people/${person.public_id}`} className="archive-link font-medium" aria-label={`查看 ${person.display_name} 的人物档案`}>人物详情 →</Link>
        <Link href={`/search?person=${encodeURIComponent(person.id)}`} className="text-muted transition hover:text-accent hover:underline" aria-label={`搜索 ${person.display_name} 的相关作品`}>相关作品</Link>
        <Link href={catalogHref("/map", { group: person.id })} className="text-muted transition hover:text-accent hover:underline" aria-label={`按 ${person.display_name} 查看作品分组`}>作品分组</Link>
      </div>
    </article>)}</div> : <EmptyState title="此页暂无人物" description="录入人物资料后，将在此显示历史昵称与相关作品；也可返回第一页查看。" />}
    <CatalogPagination pagination={result.pagination} path="/people" query={query} label="人物分页" />
  </>;
}
