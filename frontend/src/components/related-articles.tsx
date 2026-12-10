import Link from "next/link";
import type { ArticlePage } from "@/lib/api/articles";
import { getMidiArticles, getPersonArticles } from "@/lib/api/articles";
import { ApiError } from "@/lib/api/client";
import { getServerI18n } from "@/lib/i18n/server";
import type { Locale } from "@/lib/i18n/config";
import { getMessages } from "@/lib/i18n/messages";

export async function RelatedArticlesFor({ kind, id }: { kind: "midi" | "person"; id: string }) {
  const { locale, t } = await getServerI18n();
  let articles: ArticlePage;
  try {
    articles = await (kind === "midi" ? getMidiArticles(id) : getPersonArticles(id));
  } catch (error) {
    if (!(error instanceof ApiError)) throw error;
    return <p className="border-t border-line pt-5 text-sm text-muted">{t.articles.relatedUnavailable}<Link href="/articles" className="archive-link ml-2">{t.articles.browseArticles}</Link></p>;
  }
  return <RelatedArticles articles={articles} moreHref={`/articles/related?kind=${kind}&id=${encodeURIComponent(id)}`} locale={locale} />;
}

export function RelatedArticles({ articles, moreHref, locale = "zh" }: { articles: ArticlePage; moreHref?: string; locale?: Locale }) {
  const t = getMessages(locale);
  if (!articles.total) return null;
  return <section className="border-t border-line pt-7">
    <h2 className="mb-4 font-serif text-2xl font-bold">{t.articles.relatedHeading} <span className="font-mono text-sm font-normal text-muted">({articles.total})</span></h2>
    <ul className="space-y-2.5">{articles.data.map(article => <li key={article.id} className="border border-line bg-surface p-4 shadow-xs transition hover:border-accent">
      <Link href={`/articles/${article.id}`} className="archive-link font-serif text-base font-semibold">{article.title}</Link>
      <p className="mt-1.5 font-mono text-xs text-muted">{article.updated_at.slice(0, 10)} · {article.author_username}</p>
    </li>)}</ul>
    {moreHref && articles.total > articles.pageSize && <Link href={moreHref} className="mt-4 inline-block archive-link text-sm">{t.articles.viewAllRelated}</Link>}
  </section>;
}
