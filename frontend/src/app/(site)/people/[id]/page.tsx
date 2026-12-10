import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { getPersonById } from "@/lib/api/person";
import { catalogHref, getCatalogPeople } from "@/lib/api/catalog";
import { ApiError } from "@/lib/api/client";
import { Section, Unavailable } from "@/components/archive";
import type { Metadata } from "next";
import { Markdown, markdownHeadings, markdownSummary } from "@/components/markdown";
import { Suspense } from "react";
import { RelatedArticlesFor } from "@/components/related-articles";
import { PersonAvatar } from "@/components/person-avatar";
import { PersonWorks } from "@/components/person-works";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { absoluteUrl, jsonLd, siteOrigin } from "@/lib/seo";
import { personSchema, type Crumb } from "@/lib/schema";
import { getServerI18n } from "@/lib/i18n/server";

type Collaborator = { name: string; personId: string; source: string; publicId?: string };
async function resolveCollaborators(profile: Record<string, unknown>): Promise<Collaborator[]> {
  const raw = Array.isArray(profile.collaborators) ? profile.collaborators : [];
  const items = raw.filter((item): item is Record<string, unknown> => typeof item === "object" && item !== null)
    .map(item => ({ name: String(item.name ?? "合作者"), personId: String(item.personId ?? ""), source: String(item.source ?? "") }));
  const resolved: Collaborator[] = [];
  for (let start = 0; start < items.length; start += 6) {
    resolved.push(...await Promise.all(items.slice(start, start + 6).map(async item => {
      try {
        if (/^(?:[1-9]\d{0,18}|[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12})$/.test(item.personId)) {
          const person = await getPersonById(item.personId);
          return { ...item, publicId: person.person.public_id };
        }
        if (item.name && new TextEncoder().encode(item.name).length <= 200) {
          const matches = await getCatalogPeople({ page: 1, pageSize: 20, q: item.name });
          const exact = matches.data.filter(person => person.display_name === item.name || person.aliases.includes(item.name));
          if (exact.length === 1 && matches.pagination.total <= 20) return { ...item, publicId: exact[0].public_id };
        }
      } catch { /* A missing or unavailable profile stays plain text. */ }
      return item;
    })));
  }
  return resolved;
}

export const dynamic = "force-dynamic";
export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  try {
    const detail = await getPersonById(id);
    const title = detail.person.display_name;
    const description = markdownSummary(detail.person.summary || detail.person.biography || `${title} 的人物档案、历史昵称与相关 MIDI 作品。`, 155);
    const sameAs = Array.isArray(detail.person.profile.sameAs) ? detail.person.profile.sameAs.filter((url): url is string => typeof url === "string" && /^https:\/\//.test(url)) : [];
    return {
      title,
      description,
      alternates: { canonical: `/people/${detail.person.public_id}` },
      openGraph: {
        type: "profile",
        title,
        description,
        locale: "zh_CN",
        url: absoluteUrl(`/people/${detail.person.public_id}`) ?? undefined,
      },
      twitter: { card: "summary_large_image", title, description },
      other: sameAs.length ? { "profile:same_as": sameAs } : undefined,
    };
  } catch {
    const { t } = await getServerI18n();
    return { title: t.people.detailFallbackMetaTitle, robots: { index: false, follow: false } };
  }
}

export default async function PersonPage({ params, searchParams }: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ worksPage?: string | string[] }>;
}) {
  const [{ id }, { locale, t }] = await Promise.all([params, getServerI18n()]);
  const stableId = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/.test(id);
  const legacyId = /^[1-9]\d{0,18}$/.test(id) && BigInt(id) <= BigInt("9223372036854775807");
  if (!stableId && !legacyId) notFound();
  let detail;
  try { detail = await getPersonById(id); } catch (error) {
    if (error instanceof ApiError && error.status === 404) notFound();
    if (error instanceof ApiError) return <Unavailable />;
    throw error;
  }
  if (!stableId) permanentRedirect(`/people/${detail.person.public_id}`);
  const profile = detail.person.profile;
  const collaborators = await resolveCollaborators(profile);
  const summary = detail.person.summary || markdownSummary(detail.person.biography ?? `${detail.person.display_name} 的人物档案、历史昵称与相关 MIDI 作品。`, 155);
  const sameAs = Array.isArray(profile.sameAs) ? profile.sameAs.filter((url): url is string => typeof url === "string" && /^https:\/\//.test(url)) : [];
  const structuredData = personSchema({
    origin: siteOrigin() ?? undefined, publicId: detail.person.public_id, name: detail.person.display_name,
    description: summary, aliases: detail.aliases, sameAs, dateModified: detail.person.updated_at,
  });
  const facts = ["country", "activeTime", "pronunciation", "birthText", "birthplace", "residence", "education", "gender", "roles"].filter(key => profile[key] && (!Array.isArray(profile[key]) || profile[key].length));
  const sites = Array.isArray(profile.sites) ? profile.sites : [];
  const sources = Array.isArray(profile.sources) ? profile.sources : [];
  const worksSource = sources
    .map(item => typeof item === "object" && item ? (item as Record<string, unknown>).catalogSource : undefined)
    .find((value): value is string => typeof value === "string" && Boolean(value.trim()) && new TextEncoder().encode(value).length <= 500);
  const worksFilter = worksSource ? { source: worksSource } : { person: detail.person.id };
  const worksSearchHref = worksSource
    ? catalogHref("/midis", worksFilter)
    : `/search?person=${encodeURIComponent(detail.person.id)}`;
  const sourceMapHref = worksSource
    ? catalogHref("/map", { by: "source", group: worksSource })
    : catalogHref("/map", { group: detail.person.id });
  const requestedPage = (await searchParams).worksPage;
  const worksPage = typeof requestedPage === "string" && /^[1-9]\d{0,5}$/.test(requestedPage) ? Number(requestedPage) : 1;
  const headings = markdownHeadings(detail.person.biography ?? "");
  const neighbors = [detail.previous, detail.next].filter(Boolean);

  const i18nCrumbs: Crumb[] = [
    { name: t.common.home, path: "/" },
    { name: t.people.title, path: "/people" },
    { name: detail.person.display_name, path: `/people/${detail.person.public_id}` },
  ];
  return <article className="record-page">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(structuredData) }} />
    <Breadcrumbs items={i18nCrumbs} locale={locale} />
    <header className="record-header">
      <p className="eyebrow">PERSON PROFILE / #{detail.person.id}</p>
      <div className="mb-4 mt-3 flex min-w-0 items-center gap-5">
        <PersonAvatar avatar={profile.avatar} name={detail.person.display_name} size={96} />
        <h1 className="min-w-0 break-words font-serif text-4xl">{detail.person.display_name}</h1>
      </div>
      <p className="max-w-3xl text-base leading-8 text-muted sm:text-lg">{summary}</p>
    </header>
    <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_18.5rem]">
      <div className="min-w-0 space-y-8">
        <section aria-labelledby="bio-title"><h2 id="bio-title" className="mb-4 font-serif text-2xl font-bold">{t.people.bioHeading}</h2>{detail.person.biography ? <Markdown source={detail.person.biography} /> : <p className="text-muted">{t.people.bioEmpty}</p>}</section>
        <Section title={t.people.aliasesHeading}><p>{detail.aliases.join(" / ") || t.people.aliasesEmptyDetail}</p>{Array.isArray(profile.aliasDetails) && <ul className="mt-3 space-y-2 text-sm">{profile.aliasDetails.map((item, index) => typeof item === "object" && item && <li key={index}><strong>{String((item as Record<string, unknown>).name ?? "")}</strong> · {String((item as Record<string, unknown>).note ?? "")} {String((item as Record<string, unknown>).period ?? "")} {String((item as Record<string, unknown>).source ?? "")}</li>)}</ul>}</Section>
        {Array.isArray(profile.timeline) && profile.timeline.length > 0 && <Section title={t.people.timelineHeading}><ol className="space-y-4">{profile.timeline.map((item, index) => typeof item === "object" && item && <li key={index} className="border-l-3 border-accent/65 bg-surface/60 py-2.5 pl-4 pr-3"><p className="font-mono text-xs text-muted">{String((item as Record<string, unknown>).time ?? t.people.timeUnconfirmed)}</p><Markdown source={String((item as Record<string, unknown>).event ?? "")} /></li>)}</ol></Section>}
        {sources.length > 0 && <Section title={t.people.sourcesHeading}><ul className="space-y-3">{sources.map((item, index) => typeof item === "object" && item && <li key={index}>{String((item as Record<string, unknown>).title ?? t.people.unnamedSource)} {typeof (item as Record<string, unknown>).url === "string" && <a className="archive-link" href={String((item as Record<string, unknown>).url)} rel="noopener noreferrer" target="_blank">{t.people.viewSource}</a>}</li>)}</ul></Section>}
        {typeof profile.rights === "string" && profile.rights && <Section title={t.people.rightsHeading}><Markdown source={profile.rights} /></Section>}
        {Array.isArray(profile.works) && profile.works.length > 0 && <Section title={t.people.externalWorksHeading}><ul className="space-y-3">{profile.works.map((item, index) => { if (typeof item !== "object" || !item) return null; const work = item as Record<string, unknown>, title = String(work.title ?? "Work"), internal = typeof work.midiId === "string" && /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/.test(work.midiId); return <li key={index}>{internal ? <Link className="archive-link" href={`/midis/${work.midiId}`}>{title}</Link> : typeof work.url === "string" ? <a className="archive-link" href={work.url} target="_blank" rel="noopener noreferrer">{title}</a> : title} {String(work.role ?? "")}</li>; })}</ul></Section>}
        {collaborators.length > 0 && <Section title={t.people.collaboratorsHeading}><ul className="flex flex-wrap gap-2">{collaborators.map((item, index) => <li key={index} className="border border-line bg-surface px-3 py-1.5 shadow-xs">{item.publicId ? <Link className="archive-link" href={`/people/${item.publicId}`}>{item.name}</Link> : <span>{item.name}</span>}{item.source && <span className="ml-2 text-xs text-muted">{item.source}</span>}</li>)}</ul></Section>}
        {sameAs.length > 0 && <Section title={t.people.linksHeading}><ul className="space-y-2">{sameAs.map(url => <li key={url}><a className="archive-link break-all" href={url} target="_blank" rel="noopener noreferrer">{url}</a></li>)}</ul></Section>}
        {typeof profile.contact === "string" && profile.contact.trim() && <Section title={t.people.contactHeading}><p className="whitespace-pre-wrap break-words">{profile.contact}</p></Section>}
        <Suspense fallback={<Section id="related-works" title={t.people.relatedWorks}><p className="text-muted">{t.people.loadingWorks}</p></Section>}>
          <PersonWorks filter={worksFilter} publicId={detail.person.public_id} page={worksPage} />
        </Suspense>
      </div>
      <aside className="profile-rail">
        {headings.length > 0 && <nav aria-label={t.people.bioTocAria} className="border border-line border-t-3 border-t-accent bg-surface p-5 shadow-xs"><h2 className="mb-3 font-mono text-xs font-bold tracking-wider uppercase text-muted">{t.midiDetail.tocHeading}</h2><ol className="space-y-2 text-sm">{headings.map(item => <li key={item.id}><a className="archive-link" href={`#${item.id}`}>{item.title}</a></li>)}</ol></nav>}
        <div className="h-fit border border-line border-t-3 border-t-foreground bg-surface p-5 shadow-xs">
          <h2 className="font-serif text-lg font-bold">{t.people.profileRailTitle}</h2>
          <dl className="mt-4 space-y-3.5 text-sm">{facts.map(key => <div key={key}><dt className="text-xs text-muted">{t.people.facts[key] ?? key}</dt><dd className="mt-0.5">{Array.isArray(profile[key]) ? (profile[key] as unknown[]).join(t.listSep) : String(profile[key])}{key === "birthText" && profile.birthCertainty && profile.birthCertainty !== "confirmed" ? ` (${profile.birthCertainty === "approximate" ? t.people.birthApprox : t.people.birthUnconfirmed})` : ""}</dd></div>)}{sites.map((item, index) => typeof item === "object" && item && <div key={`site-${index}`}><dt className="text-xs text-muted">{t.people.siteLabel}</dt><dd className="mt-0.5">{typeof (item as Record<string, unknown>).url === "string" ? <a className="archive-link" href={String((item as Record<string, unknown>).url)} target="_blank" rel="noopener noreferrer">{String((item as Record<string, unknown>).name ?? t.people.siteLabel)} ↗</a> : String((item as Record<string, unknown>).name ?? t.people.siteLabel)}</dd></div>)}<div className="border-t border-line pt-3"><dt className="text-xs text-muted">{t.midiDetail.lastUpdated.replace(/[：:]\s*$/, "")}</dt><dd className="mt-0.5 font-mono text-xs">{detail.person.updated_at.slice(0, 10)} · rev.{detail.person.revision}</dd></div></dl>
          <Link className="mt-5 inline-block text-sm font-medium archive-link" href={worksSearchHref}>{t.people.searchWorksLink}</Link>
          <div className="mt-3 flex flex-wrap gap-3 text-xs"><Link className="archive-link" href={sourceMapHref}>{t.people.sourceMapLink}</Link><Link className="archive-link" href="/recovery">{t.nav.recovery}</Link><Link className="archive-link" href="/midis">{t.nav.midis}</Link></div>
        </div>
      </aside>
    </div>
    <div className="mt-10"><Suspense fallback={<p className="text-sm text-muted">{t.midiDetail.loadingRelatedArticles}</p>}><RelatedArticlesFor kind="person" id={detail.person.public_id} /></Suspense></div>
    {neighbors.length > 0 && <nav aria-label={t.people.neighborsAria} className="mt-10 flex justify-between border-t border-line pt-5 text-sm">{detail.previous ? <Link className="archive-link" href={`/people/${detail.previous.public_id}`}>← {detail.previous.display_name}</Link> : <span />}{detail.next ? <Link className="archive-link" href={`/people/${detail.next.public_id}`}>{detail.next.display_name} →</Link> : <span />}</nav>}
  </article>;
}
