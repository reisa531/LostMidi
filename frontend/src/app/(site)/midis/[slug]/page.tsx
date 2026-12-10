import { RecordAccess, RecordEditLink } from "@/components/record-access";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { getMidiByPublicId, getMidiBySlug } from "@/lib/api/midi";
import { ApiError } from "@/lib/api/client";
import { Status, Section, Unavailable, ExternalSource, dateLabel, copyrightLabel, distributionLabel, roleName } from "@/components/archive";
import { MidiFileInformation } from "@/components/midi-file-information";
import { UsageTerms } from "@/components/usage-terms";
import { EvidenceAttachments } from "@/components/evidence-attachments";
import type { Metadata } from "next";
import { Markdown, markdownSummary } from "@/components/markdown";
import { Suspense } from "react";
import { RelatedArticlesFor } from "@/components/related-articles";
import { RelatedEntries } from "@/components/related-entries";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { CitationLink } from "@/components/citation-link";
import { RecordToc } from "@/components/record-toc";
import { catalogHref } from "@/lib/api/catalog";
import { absoluteUrl, jsonLd, siteOrigin } from "@/lib/seo";
import { musicCompositionSchema, type Crumb } from "@/lib/schema";
import { extractMidiFileMetadata } from "@/lib/midi-file-metadata";
import { getServerI18n } from "@/lib/i18n/server";
export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  try {
    const stableId = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/.test(slug);
    const detail = stableId ? await getMidiByPublicId(slug) : await getMidiBySlug(slug);
    const title = detail.entry.title;
    const description = markdownSummary(detail.entry.description || `查看 ${title} 的 MIDI 作品、署名、来源与寻回记录。`, 155);
    const path = `/midis/${detail.entry.slug}`;
    return {
      title,
      description,
      alternates: { canonical: path },
      openGraph: {
        type: "article",
        title,
        description,
        locale: "zh_CN",
        url: absoluteUrl(path) ?? undefined,
        modifiedTime: detail.entry.updated_at,
      },
      twitter: { card: "summary_large_image", title, description },
    };
  } catch {
    const { t } = await getServerI18n();
    return { title: t.midiDetail.fallbackMetaTitle, robots: { index: false, follow: false } };
  }
}

function validHttpUrl(value: string | null): value is string {
  if (!value) return false;
  try { return ["http:", "https:"].includes(new URL(value).protocol); } catch { return false; }
}

export default async function MidiDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const [{ slug }, { locale, t }] = await Promise.all([params, getServerI18n()]);
  const stableId = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/.test(slug);
  if (!stableId && (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug) || slug.length > 160)) notFound();
  let detail;
  try { detail = stableId ? await getMidiByPublicId(slug) : await getMidiBySlug(slug); } catch (error) {
    if (error instanceof ApiError && error.status === 404) notFound();
    if (error instanceof ApiError) return <Unavailable />;
    throw error;
  }
  if (slug !== detail.entry.slug) redirect(`/midis/${detail.entry.slug}`);
  const { entry, historical_sources, recovery_events, files } = detail;
  const citationPath = `/midis/by-id/${entry.public_id}`;
  const fileMetadata = extractMidiFileMetadata(entry.description ?? "");
  const credits = detail.credits.filter(credit => credit.role !== "contributor");
  const authors = new Map(detail.people.map(person => [person.id, person]));
  const personPath = (personId: string) => `/people/${authors.get(personId)?.public_id ?? personId}`;
  const composer = credits.find(credit => credit.role === "composer");
  const sourceNames = [...new Set(historical_sources.map(source => source.website_name))];
  const sourceUrls = [...new Set(historical_sources.flatMap(s => [s.original_url, s.wayback_url]).filter(validHttpUrl))];
  const structuredData = musicCompositionSchema({
    origin: siteOrigin() ?? undefined, path: `/midis/${detail.entry.slug}`, title: entry.title,
    description: entry.description ? markdownSummary(entry.description, 155) : undefined,
    identifier: entry.public_id,
    dateCreated: entry.estimated_date ?? (entry.estimated_year ? String(entry.estimated_year) : undefined),
    dateModified: entry.updated_at,
    composers: credits.filter(credit => credit.role === "composer").map(credit => ({ name: credit.display_name, path: personPath(credit.person_id) })),
    contributors: credits.filter(credit => credit.role !== "composer").map(credit => ({ name: credit.display_name, path: personPath(credit.person_id) })),
    license: entry.license,
    copyrightHolder: entry.rights_holder,
    keywords: [entry.title, ...sourceNames, "MIDI", "早期网络 MIDI"],
    sameAs: sourceUrls.length ? sourceUrls : undefined,
  });
  const crumbs: Crumb[] = [
    { name: t.common.home, path: "/" },
    { name: t.catalog.title, path: "/midis" },
    { name: entry.title, path: `/midis/${detail.entry.slug}` },
  ];
  return <RecordAccess key={entry.id} kind="midis" id={String(entry.id)}><article className="record-page">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(structuredData) }} />
    <Breadcrumbs items={crumbs} locale={locale} />
    <header className="record-header">
      <p className="eyebrow">ARCHIVE RECORD / #{entry.id}</p>
      <div className="flex flex-wrap items-baseline justify-between gap-x-4">
        <h1 className="mb-4 mt-3 break-words font-serif text-4xl leading-tight">{entry.title}</h1>
        <RecordEditLink href={`/admin/midis/${entry.id}/edit`} label={t.midiDetail.editMidi} />
      </div>
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
        <Status status={entry.archive_status} locale={locale} />
        <span className="font-mono text-xs text-muted">{t.midiDetail.estimatedTime}{entry.estimated_date ? t.common.eraApproxDate(entry.estimated_date) : entry.estimated_year ? t.common.eraApproxYear(entry.estimated_year) : t.midiDetail.unknownShort}</span>
        <span className="font-mono text-xs text-muted">{t.midiDetail.lastUpdated}{dateLabel(entry.updated_at, locale)}</span>
      </div>
    </header>
    <div className="record-grid">
      <RecordToc
        heading={t.midiDetail.tocHeading}
        ariaLabel={t.midiDetail.tocAria}
        items={[
          { id: "record-credits", label: t.midiDetail.credits },
          { id: "record-contributors", label: t.midiDetail.contributors },
          { id: "record-sources", label: t.midiDetail.sources },
          { id: "record-recovery", label: t.midiDetail.recovery },
          { id: "record-files", label: t.midiDetail.files },
          { id: "record-rights", label: t.midiDetail.rights },
          { id: "record-cite", label: t.midiDetail.cite },
        ]}
      />
      <div className="record-body">
        {fileMetadata.description ? <Markdown source={fileMetadata.description} className="mb-9" /> : <p className="mb-9 text-muted">{t.midiDetail.noDescription}</p>}
        <Section id="record-credits" title={t.midiDetail.credits}>{credits.length ? <ul className="grid gap-3 sm:grid-cols-2">{credits.map(credit => {
          const rights = authors.get(credit.person_id)?.profile.rights;
          return <li key={`${credit.person_id}-${credit.role}`} className="flex min-w-0 flex-wrap items-center gap-x-3 gap-y-2 border border-line bg-surface px-4 py-3 shadow-xs transition hover:border-accent">
            <Link className="archive-link min-w-0 break-words font-serif text-base font-semibold" href={personPath(credit.person_id)}>{credit.display_name}</Link>
            <span className="border border-line bg-wash/70 px-2 py-0.5 text-xs text-muted">{roleName(credit.role, locale)}</span>
            {typeof rights === "string" && rights.trim() && <UsageTerms author={credit.display_name} terms={rights} />}
          </li>;
        })}</ul> : <p className="text-muted">{t.common.authorPending}</p>}</Section>
        <Section id="record-contributors" title={t.midiDetail.contributors}><p className="text-muted">{t.midiDetail.contributorsIntro}</p>{detail.contributors?.length ? <ul className="flex flex-wrap gap-2">{detail.contributors.map(username => <li key={username} className="border border-line bg-surface px-3 py-1 font-mono text-xs">{username}</li>)}</ul> : <p className="text-muted">{t.midiDetail.noContributors}</p>}</Section>
        <Section id="record-sources" title={t.midiDetail.sources}>{historical_sources.length ? <><p className="text-xs text-muted">{t.midiDetail.sourcesCount(historical_sources.length)}</p><div className="space-y-3">{historical_sources.map((source, index) => {
          const typeLabel = t.midiDetail.sourceTypes[source.source_type] ?? source.source_type;
          const dateParts = [
            source.first_seen_at ? t.midiDetail.firstSeen(source.first_seen_at.slice(0, 10)) : null,
            source.last_seen_at ? t.midiDetail.lastSeen(source.last_seen_at.slice(0, 10)) : null,
            source.checked_at ? t.midiDetail.checkedAt(source.checked_at.slice(0, 10)) : null,
          ].filter(Boolean);
          let sameSourceHref: string | null = null;
          try { sameSourceHref = catalogHref("/map", { by: "source", group: source.website_name }); } catch { sameSourceHref = null; }
          return <details className="group min-w-0 border border-line bg-surface shadow-xs [overflow-wrap:anywhere]" key={source.id} open={index === 0}>
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-4 py-3.5 marker:hidden transition hover:bg-wash/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">
              <span className="flex min-w-0 flex-wrap items-center gap-x-2.5 gap-y-1">
                <span className="font-semibold text-foreground">{source.website_name}</span>
                {typeLabel && <span className="source-pill">{typeLabel}</span>}
                {source.credibility > 0 && <span className="source-pill source-pill--score">{t.midiDetail.credibilityLabel(source.credibility)}</span>}
                {source.first_seen_at && <span className="font-mono text-xs font-normal text-muted">{source.first_seen_at.slice(0, 10)}</span>}
                {source.evidence_files?.length ? <span className="font-mono text-xs font-normal text-muted">{t.midiDetail.attachmentsCount(source.evidence_files.length)}</span> : null}
              </span>
              <span aria-hidden="true" className="shrink-0 text-accent transition-transform group-open:rotate-180">⌄</span>
            </summary>
            <div className="space-y-3 border-t border-line px-4 py-4">
              {dateParts.length > 0 && <p className="font-mono text-xs text-muted">{dateParts.join(" · ")}</p>}
              {(source.original_url || source.wayback_url || sameSourceHref) && <div className="flex flex-wrap items-center gap-2.5 text-xs">
                {source.original_url && <span className="source-link-btn"><ExternalSource url={source.original_url} label={t.midiDetail.originalUrl} /></span>}
                {source.wayback_url && <span className="source-link-btn"><ExternalSource url={source.wayback_url} label={t.midiDetail.waybackUrl} /></span>}
                {sameSourceHref && <Link href={sameSourceHref} className="source-link-btn source-link-btn--muted">{t.midiDetail.viewSameSource}</Link>}
              </div>}
              {source.notes ? <Markdown source={source.notes} /> : <p className="text-muted">{t.midiDetail.noSourceNotes}</p>}
              <EvidenceAttachments midiId={entry.id} files={source.evidence_files ?? []} />
            </div>
          </details>;
        })}</div></> : <p className="text-muted">{t.midiDetail.noSources}</p>}</Section>
        <Section id="record-recovery" title={t.midiDetail.recovery}>{recovery_events.length ? recovery_events.map(event => <div className="min-w-0 border-l-3 border-accent/70 bg-surface/60 py-3 pl-5 pr-4 [overflow-wrap:anywhere]" key={event.id}>
          <p className="mb-2 font-mono text-xs text-muted">{dateLabel(event.recovered_at, locale)} · {event.recovered_by_name ?? t.midiDetail.finderUnknown}</p>
          <Markdown source={event.story} /><div className="mt-3"><p className="text-xs font-medium text-muted">{t.midiDetail.evidenceNotes}</p>{event.evidence ? <Markdown source={event.evidence} /> : <p className="text-muted">{t.midiDetail.notAddedYet}</p>}</div>
          <div className="mt-4"><EvidenceAttachments midiId={entry.id} files={event.evidence_files ?? []} /></div>
        </div>) : <p className="text-muted">{t.midiDetail.noRecovery}</p>}</Section>
        <MidiFileInformation slug={entry.slug} stored={files} metadata={fileMetadata.files}
          redistributionProhibited={Boolean(entry.description?.includes("《音乐利用規約》禁止未经许可的 MIDI 再分发"))} />
        <Section id="record-rights" title={t.midiDetail.rights}><dl className="grid gap-4 border border-line bg-surface p-5 shadow-xs sm:grid-cols-2">
          <div><dt className="text-xs text-muted">{t.midiDetail.copyrightStatus}</dt><dd className="mt-1 font-medium">{copyrightLabel(entry.copyright_status, locale)}</dd></div>
          <div><dt className="text-xs text-muted">{t.midiDetail.distributionPermission}</dt><dd className="mt-1 font-medium">{distributionLabel(entry.distribution_permission, locale)}</dd></div>
          <div><dt className="text-xs text-muted">{t.midiDetail.license}</dt><dd className="mt-1">{entry.license ?? t.midiDetail.unconfirmed}</dd></div>
          <div><dt className="text-xs text-muted">{t.midiDetail.rightsHolder}</dt><dd className="mt-1">{entry.rights_holder ?? t.midiDetail.unconfirmed}</dd></div>
        </dl></Section>
        <Section id="record-cite" title={t.midiDetail.cite}>
          <CitationLink href={absoluteUrl(citationPath) ?? citationPath} />
          <p className="text-muted">{t.midiDetail.citeHint(String(entry.id))}</p>
        </Section>
        <Suspense fallback={<p className="border-t border-line pt-5 text-sm text-muted">{t.midiDetail.loadingRelatedEntries}</p>}>
          <RelatedEntries sources={sourceNames} person={composer ? { id: composer.person_id, name: composer.display_name } : undefined} excludeSlug={entry.slug} />
        </Suspense>
        <Suspense fallback={<p className="text-sm text-muted">{t.midiDetail.loadingRelatedArticles}</p>}><RelatedArticlesFor kind="midi" id={detail.entry.public_id} /></Suspense>
      </div>
    </div>
  </article></RecordAccess>;
}
