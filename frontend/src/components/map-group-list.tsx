"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useI18n } from "./i18n-provider";

export type MapGroupItem = {
  key: string;
  label: string;
  href: string;
  active: boolean;
  statsText: string;
};

export function MapGroupList({ items }: { items: MapGroupItem[] }) {
  const { t } = useI18n();
  const [filter, setFilter] = useState("");
  const needle = filter.trim().toLowerCase();

  const visible = useMemo(() => {
    if (!needle) return items;
    return items.filter(item => item.label.toLowerCase().includes(needle));
  }, [items, needle]);

  return <>
    {items.length > 6 && <div className="group-filter">
      <input
        type="search"
        value={filter}
        onChange={e => setFilter(e.target.value)}
        aria-label={t.map.filterGroupsAria}
        placeholder={t.map.filterGroupsPlaceholder}
      />
      {filter && <button type="button" aria-label={t.common.clearInput} onClick={() => setFilter("")}>×</button>}
    </div>}
    {needle && <p className="mb-2 font-mono text-[11px] text-muted">{t.map.filterGroupsMatch(visible.length, items.length)}</p>}
    {visible.length ? <ul>{visible.map(group => <li key={group.key}>
      <Link href={group.href} aria-current={group.active ? "true" : undefined}>
        <strong>{group.label}</strong>
        <span>{group.statsText}</span>
      </Link>
    </li>)}</ul> : <div className="border-t border-line py-5 text-xs leading-6 text-muted">
      <p>{t.map.filterGroupsEmpty}</p>
      <Link href={`/search?q=${encodeURIComponent(filter.trim())}`} className="archive-link mt-1.5 inline-block">{t.map.searchWholeArchive}</Link>
    </div>}
  </>;
}
