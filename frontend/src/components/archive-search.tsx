"use client";

import { useRef, useState } from "react";
import { SearchMark } from "./archive-brand";
import { useI18n } from "./i18n-provider";

export function ArchiveSearch({ query = "", person }: { query?: string; person?: string }) {
  const { t } = useI18n();
  const [value, setValue] = useState(query);
  const inputRef = useRef<HTMLInputElement>(null);

  return <form
    action="/search"
    method="get"
    role="search"
    className="archive-search"
    onSubmit={event => {
      const trimmed = value.trim();
      if (!trimmed && !person) {
        event.preventDefault();
        inputRef.current?.focus();
        return;
      }
      if (trimmed !== value) setValue(trimmed);
    }}>
    <SearchMark />
    <label className="sr-only" htmlFor="archive-query">{t.common.searchPlaceholder}</label>
    <input
      ref={inputRef}
      data-archive-search
      id="archive-query"
      type="search"
      name="q"
      value={value}
      onChange={event => setValue(event.target.value)}
      maxLength={200}
      placeholder={t.common.searchPlaceholder}
    />
    {value && <button
      type="button"
      className="archive-search-clear"
      aria-label={t.common.clearInput}
      onClick={() => { setValue(""); inputRef.current?.focus(); }}>
      ×
    </button>}
    {person && <input type="hidden" name="person" value={person} />}
    <button type="submit" className="archive-search-submit">{t.common.searchButton}<span aria-hidden="true"> ↗</span></button>
  </form>;
}
