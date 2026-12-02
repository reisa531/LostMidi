import { ArchiveSearch } from "@/components/archive-search";
import Link from "next/link";
import { ApiError } from "@/lib/api/client";
import { getCatalogEntries, getCatalogPeople, type SearchParams } from "@/lib/api/catalog";
import { getPersonById } from "@/lib/api/person";
import type { CatalogEntries, CatalogPeople } from "@/lib/api/types";
import { Unavailable } from "@/components/archive";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { EmptyState, PageHeader } from "@/components/catalog/ui";
import { pageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export const metadata = pageMetadata({
  title: "搜索档案",
  description: "按作品名称、slug、人物姓名、历史昵称或历史来源快速检索早期网络 MIDI 档案。",
  path: "/search",
  noIndex: true,
});

export default async function SearchPage({ searchParams }: { searchParams: Promise<SearchParams> }) {
  const raw = await searchParams;
  const rawQ = raw.q;
  const q = rawQ === "" ? undefined : rawQ;
  const pageRaw = raw.page;
  const midiPageRaw = raw.midiPage ?? pageRaw;
  const peoplePageRaw = raw.peoplePage ?? pageRaw;
  const personId = raw.person;
  if ((q !== undefined && (typeof q !== "string" || !q.trim() || new TextEncoder().encode(q).length > 200)) ||
      (personId !== undefined && (typeof personId !== "string" || !/^[1-9]\d{0,18}$/.test(personId) || BigInt(personId) > BigInt("9223372036854775807"))) ||
      ([pageRaw, midiPageRaw, peoplePageRaw].some(value => value !== undefined && (typeof value !== "string" || !/^[1-9]\d*$/.test(value) || Number(value) > 1000000))))
    return <EmptyState title="搜索条件无效" description="输入 1 到 200 字节的关键词，从第一页重新搜索。" action={<Link href="/search" className="archive-link">重置搜索</Link>} />;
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
      if (error instanceof ApiError && error.status === 404) return <EmptyState title="人物不存在" description="该人物档案可能已删除或链接有误。" action={<Link href="/people" className="archive-link">浏览人物</Link>} />;
      if (error instanceof ApiError) return <Unavailable />;
      throw error;
    }
  }
  const midiPages = Math.max(1, Math.ceil((entries?.pagination.total ?? 0) / 10));
  const peoplePages = Math.max(1, Math.ceil((people?.pagination.total ?? 0) / 10));
  const href = (kind: "midiPage" | "peoplePage", nextPage: number) => `/search?${new URLSearchParams({ ...(q ? { q } : {}), ...(personId ? { person: personId } : {}), midiPage: String(kind === "midiPage" ? nextPage : midiPage), ...(!personId ? { peoplePage: String(kind === "peoplePage" ? nextPage : peoplePage) } : {}) })}`;
  const btnClass = "inline-flex min-h-9 items-center border border-line bg-surface px-3 py-1.5 text-xs font-medium text-foreground transition hover:border-accent hover:text-accent";

  return <>
    <Breadcrumbs items={[{ name: "首页", path: "/" }, { name: "站内搜索", path: "/search" }]} />
    <PageHeader eyebrow="SEARCH / ARCHIVE" title="搜索档案" description="按作品名称、slug、人物姓名、历史昵称或来源名称查找。" />
    <div className="mb-8 max-w-3xl"><ArchiveSearch key={JSON.stringify([personId, q])} query={q} person={personId} /></div>
    {!q && !personId ? <EmptyState title="输入关键词开始搜索" description="支持作品名称、slug、人物姓名、历史昵称和历史来源。" /> : <>
      {personId && selectedPerson && <p className="mb-4 border border-line border-l-4 border-l-accent bg-surface p-3.5 text-sm shadow-xs">人物：<strong>{selectedPerson.person.display_name}</strong> {q && `· 关键词：“${q}”`} <Link className="archive-link ml-3 text-xs" href={q ? `/search?q=${encodeURIComponent(q)}` : "/search"}>清除人物筛选</Link></p>}
      {!personId && q && <p className="mb-6 text-sm text-muted">“<strong className="text-foreground">{q}</strong>”的搜索结果</p>}
      <section className="mb-9"><h2 className="mb-3 font-serif text-xl font-bold">作品 <span className="font-mono text-sm font-normal text-muted">({entries?.pagination.total ?? 0})</span></h2>
        {entries?.data.length ? <ul className="divide-y divide-line border border-line bg-surface px-5 shadow-xs">{entries.data.map(entry => <li key={entry.id} className="py-4"><Link className="font-serif text-lg font-semibold transition hover:text-accent hover:underline" href={`/midis/${entry.slug}`}>{entry.title}</Link><p className="mt-1 font-mono text-xs text-muted">{entry.slug} · {entry.credits.map(item => item.display_name).join("、") || "署名待补"}</p></li>)}</ul> : <EmptyState title={midiPage > midiPages ? "作品页码超出范围" : "没有匹配的作品"} action={midiPage > midiPages ? <Link className="archive-link" href={href("midiPage", 1)}>返回作品第一页</Link> : undefined} />}
        {midiPages > 1 && <nav aria-label="作品搜索结果分页" className="mt-4 flex items-center justify-between text-xs">{midiPage > 1 ? <Link rel="prev" className={btnClass} href={href("midiPage", midiPage - 1)}>← 上一页</Link> : <span />}<span className="font-mono text-muted">第 {midiPage} / {midiPages} 页</span>{midiPage < midiPages ? <Link rel="next" className={btnClass} href={href("midiPage", midiPage + 1)}>下一页 →</Link> : <span />}</nav>}
      </section>
      {!personId && <section><h2 className="mb-3 font-serif text-xl font-bold">人物 <span className="font-mono text-sm font-normal text-muted">({people?.pagination.total ?? 0})</span></h2>
        {people?.data.length ? <ul className="divide-y divide-line border border-line bg-surface px-5 shadow-xs">{people.data.map(person => <li key={person.id} className="py-4"><Link className="font-serif text-lg font-semibold transition hover:text-accent hover:underline" href={`/people/${person.public_id}`}>{person.display_name}</Link><p className="mt-1 text-xs text-muted">历史昵称：{person.aliases.join(" / ") || "尚未登记"} · <span className="font-mono">{person.midi_count} 部作品</span></p></li>)}</ul> : <EmptyState title={peoplePage > peoplePages ? "人物页码超出范围" : "没有匹配的人物"} action={peoplePage > peoplePages ? <Link className="archive-link" href={href("peoplePage", 1)}>返回人物第一页</Link> : undefined} />}
        {peoplePages > 1 && <nav aria-label="人物搜索结果分页" className="mt-4 flex items-center justify-between text-xs">{peoplePage > 1 ? <Link rel="prev" className={btnClass} href={href("peoplePage", peoplePage - 1)}>← 上一页</Link> : <span />}<span className="font-mono text-muted">第 {peoplePage} / {peoplePages} 页</span>{peoplePage < peoplePages ? <Link rel="next" className={btnClass} href={href("peoplePage", peoplePage + 1)}>下一页 →</Link> : <span />}</nav>}
      </section>}
    </>}
  </>;
}
