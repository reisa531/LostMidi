"use client";

import { useEffect, useState } from "react";

export type TocItem = { id: string; label: string };

export function RecordToc({ heading, ariaLabel, items, className = "record-index" }: {
  heading: string;
  ariaLabel: string;
  items: TocItem[];
  className?: string;
}) {
  const [activeId, setActiveId] = useState<string>(items[0]?.id ?? "");

  useEffect(() => {
    const targets = items
      .map(item => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);
    if (!targets.length) return;

    const visible = new Set<string>();
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) visible.add(entry.target.id);
        else visible.delete(entry.target.id);
      }
      const firstVisible = targets.find(el => visible.has(el.id));
      if (firstVisible) setActiveId(firstVisible.id);
    }, { rootMargin: "-96px 0px -65% 0px", threshold: 0 });

    for (const el of targets) observer.observe(el);
    return () => observer.disconnect();
  }, [items]);

  if (!items.length) return null;

  return <nav className={className} aria-label={ariaLabel}>
    <p>{heading}</p>
    {items.map(item => <a
      key={item.id}
      href={`#${item.id}`}
      aria-current={activeId === item.id ? "location" : undefined}
      className={activeId === item.id ? "is-active" : undefined}
      onClick={() => setActiveId(item.id)}>
      {item.label}
    </a>)}
  </nav>;
}
