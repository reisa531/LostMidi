import Link from "next/link";
import type { Metadata } from "next";
import { ApiError } from "@/lib/api/client";
import { CatalogQueryError, catalogHref, getCatalogEntries, getCatalogGroups, mapEntryQuery, readMapQuery, type SearchParams } from "@/lib/api/catalog";
import { Unavailable } from "@/components/archive";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { CatalogFilters, CatalogPagination, CatalogTable, DataNote, EmptyState, InvalidQuery, PageHeader } from "@/components/catalog/ui";
import { getPersonById } from "@/lib/api/person";
import { jsonLd, pageMetadata, siteOrigin } from "@/lib/seo";
import { collectionPageSchema } from "@/lib/schema";

export const dynamic = "force-dynamic";

const description = "按作者或历史来源站点归拢早期网络 MIDI 作品，查看各组文件留存与下载权限分布。";

export async function generateMetadata({ searchParams }: { searchParams: Promise<SearchParams> }): Promise<Metadata> {
  const params = await searchParams;
  const filtered = Boolean(params.group || params.missing || params.status || params.sort || (params.page && params.page !== "1") || (params.groupPage && params.groupPage !== "1"));
  return pageMetadata({
    title: "关系图谱 · 档案分组",
    description,
    path: "/map",
    keywords: ["MIDI 来源", "关系图谱", "按作者分组", "旧网站来源", "档案分组"],
    noIndex: filtered,
  });
}

export default async function MapPage({ searchParams }: { searchParams: Promise<SearchParams> }) {
  let query;
  try { query = readMapQuery(await searchParams); } catch (error) {
    if (error instanceof CatalogQueryError) return <InvalidQuery path="/map" />;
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
    if (error instanceof ApiError) return <Unavailable />;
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
  const selectedLabel = query.missing ? (query.by === "author" ? "未署名" : "来源待补") : selectedGroup?.label ?? (query.by === "source" ? query.group : selectedPersonName ?? `人物 ID ${query.group}`);
  const clearSelection = { ...query, group: undefined, missing: undefined, page: undefined };
  const structuredData = collectionPageSchema({
    origin: siteOrigin() ?? undefined,
    path: "/map",
    name: "关系图谱 · 档案分组",
    description,
  });

  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(structuredData) }} />
    <Breadcrumbs items={[{ name: "首页", path: "/" }, { name: "关系图谱", path: "/map" }]} />
    <PageHeader eyebrow="ATLAS / GROUPS" title="关系图谱 · 档案分组" description="按作者或来源归拢作品，查看各组的文件留存与下载权限。" />
    <nav aria-label="分组方式" className="mb-5 inline-flex max-w-full flex-wrap gap-1 border border-line bg-surface p-1 shadow-xs">
      {(["author", "source"] as const).map(by => <Link key={by} href={catalogHref("/map", { ...query, by, group: undefined, missing: undefined, groupPage: undefined, page: undefined })} aria-current={query.by === by ? "page" : undefined} className={`px-5 py-2.5 text-sm transition ${query.by === by ? "bg-accent font-semibold text-white" : "text-muted hover:bg-wash hover:text-accent"}`}>{by === "author" ? "按作者分组" : "按历史来源"}</Link>)}
    </nav>
    <div className="map-browser">
      <section className="group-index" aria-labelledby="group-summary">
        <header><h2 id="group-summary">{query.by === "author" ? "人物索引" : "来源索引"}</h2><span className="font-mono">{groups.pagination.total.toLocaleString("zh-CN")} 组</span></header>
        {groups.data.length ? <ul>{groups.data.map(group => {
          const active = selected && (group.key === "" ? query.missing === query.by : group.key === query.group);
          const href = catalogHref("/map", { ...query, group: group.key || undefined, missing: group.key === "" ? query.by : undefined, page: undefined });
          return <li key={group.key}><Link href={`${href}#group-entries`} aria-current={active ? "true" : undefined}>
            <strong>{group.label}</strong><span>{group.entries} 部作品 · {group.with_files} 部有文件 · {group.downloadable} 部可下载</span>
          </Link></li>;
        })}</ul> : <EmptyState title="此页暂无分组" description="按已收录作品的署名与来源生成分组；未署名或缺少来源的作品单独归入待补组。" />}
        <CatalogPagination pagination={groups.pagination} path="/map" query={query} pageKey="groupPage" label="分组分页" />
        <details className="mt-4 border-t border-line pt-3 text-xs leading-6 text-muted"><summary className="font-medium text-foreground">统计口径</summary><p className="mt-1.5">组内按作品去重，同一作品可归属多个作者或来源；上方分组数不受作品筛选影响。</p><DataNote /></details>
      </section>
      <section id="group-entries" aria-labelledby="group-title" className="scroll-mt-20">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div className="min-w-0"><p className="eyebrow">分组 / 作品</p><h2 id="group-title" className="mt-1.5 font-serif text-2xl font-bold [overflow-wrap:anywhere]">{selected ? selectedLabel : "选择一个分组"}</h2></div>
          {selected && <Link className="archive-link text-xs" href={catalogHref("/map", clearSelection)}>取消分组选择</Link>}
        </div>
        {entries ? <><CatalogFilters path="/map" query={query} /><p className="mb-3 font-mono text-xs text-muted">本组匹配 {entries.pagination.total.toLocaleString("zh-CN")} 条档案</p><CatalogTable entries={entries.data} caption="所选分组的作品" /><CatalogPagination pagination={entries.pagination} path="/map" query={query} label="分组内作品分页" /></> : <EmptyState title="从左侧索引开始探索" description="选择一位作者或一个历史来源站点，即可查看该组下的全部作品与文件留存情况。" />}
      </section>
    </div>
  </>;
}
