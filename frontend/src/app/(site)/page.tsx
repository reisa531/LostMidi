import { randomInt } from "node:crypto";
import Link from "next/link";
import type { Metadata } from "next";
import { installedSite } from "@/lib/install/state";
import { loadOverview } from "@/lib/api/overview";
import type { CatalogOverview } from "@/lib/api/types";
import { jsonLd, siteOgImage, siteOrigin } from "@/lib/seo";
import { datasetId, datasetSchema, webSiteId } from "@/lib/schema";
import type { FrontDesk } from "@/lib/front-desk";
import { Suspense } from "react";
import { ArchiveSearch } from "@/components/archive-search";

import { getArticles } from "@/lib/api/articles";
import { ApiError, apiRead } from "@/lib/api/client";
import { EntryActivity } from "@/components/catalog/ui";
import { formatNumber, htmlLang, ogLocale, type Locale } from "@/lib/i18n/config";
import { getMessages } from "@/lib/i18n/messages";
import { getServerI18n } from "@/lib/i18n/server";

export const dynamic = "force-dynamic";

type Stats = CatalogOverview["stats"];

const homeKeywords = ["早期网络 MIDI", "MIDI 档案", "网络考古", "数字档案", "MIDI 作品", "来源", "寻回记录"];

function homeDescription(siteDescription: string, locale: Locale, stats?: Stats) {
  const base = siteDescription.trim();
  if (!stats || stats.entries <= 0) return base;
  return getMessages(locale).home.metaDescWithStats(base, stats.entries, stats.people, stats.sources);
}

export async function generateMetadata(): Promise<Metadata> {
  const [site, { locale }] = await Promise.all([installedSite(), getServerI18n()]);
  let stats: Stats | undefined;
  try { const state = await loadOverview(); if ("overview" in state) stats = state.overview.stats; }
  catch { /* A metadata failure must never replace the landing page with an error page. */ }
  const title = getMessages(locale).home.metaTitle(site.name);
  const description = homeDescription(site.description, locale, stats);
  const origin = siteOrigin();
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: "/" },
    keywords: homeKeywords,
    openGraph: { type: "website", title, description, siteName: site.name, locale: ogLocale(locale), url: origin ? `${origin}/` : undefined, images: siteOgImage(title) },
    twitter: { card: "summary_large_image", title, description, images: ["/opengraph-image"] },
  };
}

function Saying({ value, locale }: { value: string; locale: Locale }) {
  const t = getMessages(locale);
  const parts = value.split(" | ");
  const sourced = parts.length === 3 && /^BV[0-9A-Za-z]{10}$/.test(parts[2]);
  return <aside className="saying" aria-label={t.home.sayingAria}>
    <span className="saying-badge">{t.home.sayingBadge}</span>
    <span>{sourced ? <>{parts[0]} <a className="archive-link ml-2 inline-block text-xs" href={`https://www.bilibili.com/video/${parts[2]}/`} target="_blank" rel="noopener noreferrer">{parts[1]} ↗</a></> : value}</span>
  </aside>;
}

export default async function Home() {
  const [state, desk, { locale, t }] = await Promise.all([loadOverview(), apiRead<FrontDesk>("/api/v1/front-desk").catch(() => null), getServerI18n()]);
  const overview = "overview" in state ? state.overview : undefined;
  const stats = overview?.stats;
  const recent = overview?.recent ?? [];
  const site = await installedSite();
  const origin = siteOrigin();
  const description = homeDescription(site.description, locale, stats);
  const langTag = htmlLang(locale);
  const structuredData = origin ? {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite", "@id": webSiteId(origin), url: `${origin}/`, name: site.name,
        alternateName: "Lost MIDI Archive", description, inLanguage: langTag,
        potentialAction: { "@type": "SearchAction", target: { "@type": "EntryPoint", urlTemplate: `${origin}/search?q={search_term_string}` }, "query-input": "required name=search_term_string" },
      },
      datasetSchema({ origin, name: `${site.name} Dataset`, description, keywords: homeKeywords, sitemapPath: "/sitemap.xml" }),
      {
        "@type": "CollectionPage", "@id": `${origin}/#collection`, url: `${origin}/`, name: t.overview.title, description,
        isPartOf: { "@id": webSiteId(origin) }, inLanguage: langTag,
        about: { "@id": datasetId(origin) },
        mainEntity: recent.length ? {
          "@type": "ItemList",
          itemListElement: recent.map((entry, index) => ({
            "@type": "ListItem", position: index + 1, name: entry.title, url: `${origin}/midis/${encodeURIComponent(entry.slug)}`,
          })),
        } : undefined,
      },
    ],
  } : null;

  return <>
    {structuredData && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(structuredData) }} />}
    <section className="front-mast" aria-labelledby="archive-title">
      <div className="front-mast-copy">
        <p className="eyebrow">{t.home.eyebrow}</p>
        <h1 id="archive-title">{t.home.heading}</h1>
        <p>{t.home.lead}</p>
      </div>
      <div className="front-mast-search">
        <ArchiveSearch />
        <nav className="hero-links" aria-label={t.home.quickLinksAria}>
          <Link href="/midis">{t.home.midiCatalogLink}</Link>
          <Link href="/people">{t.home.peopleIndexLink}</Link>
          <Link href="/recovery">{t.home.recoveryLink}</Link>
          <Link href="/map">{t.home.mapLink}</Link>
        </nav>
      </div>
    </section>

    {stats && <nav className="collection-strip" aria-label={t.home.statsAria}>
      <Link href="/midis" className="collection-stat"><span className="collection-stat-value">{formatNumber(stats.entries, locale)}</span><span className="collection-stat-label">{t.home.statMidis}<span aria-hidden="true"> →</span></span></Link>
      <Link href="/people" className="collection-stat"><span className="collection-stat-value">{formatNumber(stats.people, locale)}</span><span className="collection-stat-label">{t.home.statPeople}<span aria-hidden="true"> →</span></span></Link>
      <Link href="/map?by=source" className="collection-stat"><span className="collection-stat-value">{formatNumber(stats.sources, locale)}</span><span className="collection-stat-label">{t.home.statSources}<span aria-hidden="true"> →</span></span></Link>
      <Link href="/overview" className="collection-stat"><span className="collection-stat-value">{formatNumber(stats.files, locale)}</span><span className="collection-stat-label">{t.home.statFiles}<span aria-hidden="true"> →</span></span></Link>
    </nav>}

    {desk?.sayings.length ? <Saying value={desk.sayings[randomInt(desk.sayings.length)]} locale={locale} /> : null}

    <div className="edition-grid">
      <section aria-labelledby="recent-heading">
        <div className="section-heading"><h2 id="recent-heading">{t.home.recentHeading}</h2><Link href="/midis">{t.home.browseAllLink}</Link></div>
        {overview ? <EntryActivity entries={recent} empty={t.home.recentEmpty} locale={locale} /> : <p role="status" className="py-6 text-sm text-muted">{t.home.dataUnavailable}</p>}
      </section>
      <aside className="edition-margin">
        <section className="edition-margin-card" aria-labelledby="bulletin-heading">
          <h2 id="bulletin-heading">{t.home.bulletinHeading}</h2>
          {desk ? desk.announcements.length ? desk.announcements.map((n, i) => <details key={n.id} open={i === 0}>
            <summary>{n.title}</summary>
            <p className="whitespace-pre-wrap">{n.body}</p>
            <small>{n.author} · {n.published_at.slice(0, 10)}</small>
          </details>) : <p>{t.home.bulletinEmpty}</p> : <p>{t.home.bulletinUnavailable}</p>}
        </section>
        <div className="edition-ledger-card">
          <p className="font-medium text-foreground">{t.home.exploreTitle}</p>
          <p className="mt-1.5">
            {stats ? t.home.exploreStats(formatNumber(stats.statuses.archived, locale), formatNumber(stats.statuses.verifying, locale), formatNumber(stats.statuses.lost, locale)) : t.home.exploreFallback}
          </p>
          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 text-xs">
            <Link className="archive-link" href="/overview">{t.home.overviewLink}</Link>
            <Link className="archive-link" href="/recovery">{t.home.recoveryProgressLink}</Link>
            <Link className="archive-link" href="/about#join">{t.home.contributeLink}</Link>
          </div>
        </div>
      </aside>
    </div>

    {overview && <Suspense fallback={null}><RecentArticles locale={locale} /></Suspense>}
  </>;
}

async function RecentArticles({ locale }: { locale: Locale }) {
  const t = getMessages(locale);
  let articles;
  try { articles = await getArticles(1, 4); }
  catch (error) { if (error instanceof ApiError) return null; throw error; }
  if (!articles.data.length) return null;
  return <section className="landing-articles" aria-labelledby="article-heading">
    <div className="section-heading"><h2 id="article-heading">{t.home.articlesHeading}</h2><Link href="/articles">{t.home.allArticlesLink}</Link></div>
    <ul>{articles.data.map(article => <li key={article.id}>
      <Link href={`/articles/${article.id}`}>{article.title}</Link>
      <p>{article.author_username} · <time dateTime={article.updated_at}>{article.updated_at.slice(0, 10)}</time></p>
    </li>)}</ul>
  </section>;
}
