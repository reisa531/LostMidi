"use client";

import { SearchMark } from "./archive-brand";
import { useI18n } from "./i18n-provider";

export function ArchiveSearch({ query = "", person }: { query?: string; person?: string }) {
  const { t } = useI18n();
  return <form action="/search" method="get" role="search" className="archive-search">
    <SearchMark />
    <label className="sr-only" htmlFor="archive-query">{t.common.searchPlaceholder}</label>
    <input data-archive-search id="archive-query" type="search" name="q" defaultValue={query} maxLength={200} placeholder={t.common.searchPlaceholder} />
    {person && <input type="hidden" name="person" value={person} />}
    <button type="submit">{t.common.searchButton}<span aria-hidden="true"> ↗</span></button>
  </form>;
}
