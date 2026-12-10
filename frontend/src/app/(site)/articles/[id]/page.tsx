import { RecordAccess, RecordEditLink } from "@/components/record-access";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getArticle } from "@/lib/api/articles";
import { ApiError } from "@/lib/api/client";
import { Markdown, markdownHeadings, markdownSummary } from "@/components/markdown";
import { Unavailable } from "@/components/archive";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { RecordToc } from "@/components/record-toc";
import { absoluteUrl, jsonLd, siteOrigin } from "@/lib/seo";
import { articleSchema, type Crumb } from "@/lib/schema";
import { installedSite } from "@/lib/install/state";
import { ogLocale } from "@/lib/i18n/config";
import { getServerI18n } from "@/lib/i18n/server";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { locale, t } = await getServerI18n();
  try {
    const article = await getArticle((await params).id);
    const description = markdownSummary(article.body_markdown, 155);
    const path = `/articles/${article.id}`;
    return {
      title: article.title,
      description,
      alternates: { canonical: path },
      openGraph: {
        type: "article",
        title: article.title,
        description,
        locale: ogLocale(locale),
        url: absoluteUrl(path) ?? undefined,
        publishedTime: article.created_at,
        modifiedTime: article.updated_at,
        authors: [article.author_username],
      },
      twitter: { card: "summary_large_image", title: article.title, description },
    };
  } catch {
    return { title: t.articles.fallbackMetaTitle, robots: { index: false, follow: false } };
  }
}

export default async function ArticlePage({ params }: { params: Promise<{ id: string }> }) {
  const [{ id }, { locale, t }] = await Promise.all([params, getServerI18n()]);
  let article;
  try { article = await getArticle(id); }
  catch (error) { if (error instanceof ApiError && (error.status === 400 || error.status === 404)) notFound(); if (error instanceof ApiError) return <Unavailable locale={locale} />; throw error; }
  const description = markdownSummary(article.body_markdown, 155);
  const site = await installedSite();
  const structuredData = articleSchema({
    origin: siteOrigin() ?? undefined, path: `/articles/${article.id}`, title: article.title,
    description, siteName: site.name, authorUsername: article.author_username,
    published: article.created_at, modified: article.updated_at,
    about: [
      ...article.midis.map(midi => ({ name: midi.title, path: `/midis/${midi.slug}` })),
      ...article.people.map(person => ({ name: person.display_name, path: `/people/${person.public_id}` })),
    ],
  });
  const crumbs: Crumb[] = [
    { name: t.common.home, path: "/" },
    { name: t.articles.title, path: "/articles" },
    { name: article.title, path: `/articles/${article.id}` },
  ];
  const headings = markdownHeadings(article.body_markdown);
  return <RecordAccess key={article.id} kind="articles" id={String(article.id)}><article className="record-page">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(structuredData) }} />
    <Breadcrumbs items={crumbs} locale={locale} />
    <header className="record-header">
      <p className="eyebrow">ARCHIVE ARTICLE / #{article.id}</p>
      <div className="flex flex-wrap items-baseline justify-between gap-x-4">
        <h1 className="my-4 break-words font-serif text-4xl leading-tight">{article.title}</h1>
        <RecordEditLink href={`/admin/articles/${article.id}/edit`} label={t.articles.editArticle} />
      </div>
      <p className="font-mono text-xs text-muted">{article.author_username} · {t.articles.updatedOn(article.updated_at.slice(0, 10))}</p>
    </header>
    <div className="record-grid">
      <RecordToc
        heading={t.midiDetail.tocHeading}
        ariaLabel={t.articles.tocAria}
        items={[
          ...headings.map(item => ({ id: item.id, label: item.title })),
          { id: "article-works", label: t.articles.linkedMidis },
          ...(article.people.length > 0 ? [{ id: "article-people", label: t.articles.linkedPeople }] : []),
        ]}
      />
      <div className="record-body">
        <Markdown source={article.body_markdown} />
        <section id="article-works" className="mt-12 border-t border-line pt-7">
          <h2 className="mb-4 font-serif text-2xl font-bold">{t.articles.linkedMidis}</h2>
          <ul className="grid gap-2.5 sm:grid-cols-2">{article.midis.map(midi => <li key={midi.id} className="border border-line bg-surface px-4 py-3 shadow-xs transition hover:border-accent"><Link className="archive-link font-serif font-semibold" href={`/midis/${midi.slug}`}>{midi.title}</Link></li>)}</ul>
        </section>
        {article.people.length > 0 && <section id="article-people" className="mt-8 border-t border-line pt-7">
          <h2 className="mb-4 font-serif text-2xl font-bold">{t.articles.linkedPeople}</h2>
          <ul className="flex flex-wrap gap-2.5">{article.people.map(person => <li key={person.id} className="border border-line bg-surface px-3.5 py-2 shadow-xs transition hover:border-accent"><Link className="archive-link font-medium" href={`/people/${person.public_id}`}>{person.display_name}</Link></li>)}</ul>
        </section>}
      </div>
    </div>
  </article></RecordAccess>;
}
