"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { SearchMark } from "./archive-brand";
import { LanguageSwitcher, useI18n } from "./i18n-provider";


export function SiteNavigation() {
  const { t } = useI18n();
  const catalog = [
    { href: "/midis", label: t.nav.midis },
    { href: "/people", label: t.nav.people },
    { href: "/recovery", label: t.nav.recovery },
    { href: "/articles", label: t.nav.articles },
  ];
  const more = [
    { href: "/", label: t.nav.home },
    { href: "/overview", label: t.nav.overview },
    { href: "/map", label: t.nav.map },
    { href: "/about", label: t.nav.about },
    { href: "/changelog", label: t.nav.changelog },
    { href: "/privacy", label: t.nav.privacy },
  ];
  const pathname = usePathname();
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const searchLink = useRef<HTMLAnchorElement>(null);
  const previousOverflow = useRef<string | null>(null);
  const restoreScrolling = () => {
    if (previousOverflow.current !== null) {
      document.body.style.overflow = previousOverflow.current;
      previousOverflow.current = null;
    }
  };
  useEffect(() => { dialog.current?.close(); }, [pathname]);
  useEffect(() => {
    function shortcut(event: KeyboardEvent) {
      if (event.key !== "/" || event.repeat || event.altKey || event.ctrlKey || event.metaKey || event.isComposing || event.defaultPrevented || dialog.current?.open) return;
      if (event.target instanceof HTMLElement && (event.target.isContentEditable || event.target.closest("input, textarea, select, [aria-modal=true], dialog[open]"))) return;
      event.preventDefault();
      const field = document.querySelector<HTMLInputElement>('input[data-archive-search]');
      if (field) field.focus();
      else searchLink.current?.click();
    }
    document.addEventListener("keydown", shortcut);
    return () => { document.removeEventListener("keydown", shortcut); restoreScrolling(); };
  }, []);
  const current = (href: string) => pathname === href || (href !== "/" && pathname.startsWith(href + "/"));
  const item = (link: { href: string; label: string }) => <Link key={link.href} href={link.href}
    aria-current={current(link.href) ? "page" : undefined} onClick={() => dialog.current?.close()}>{link.label}</Link>;

  return <div className="site-tools">
    <nav className="desktop-links" aria-label={t.nav.primaryAria}>{catalog.map(item)}</nav>
    <LanguageSwitcher variant="header" />
    <Link ref={searchLink} href="/search" aria-label={t.nav.searchAria} aria-keyshortcuts="/" className="nav-search" aria-current={current("/search") ? "page" : undefined}>
      <SearchMark /><span>{t.nav.search}</span><kbd aria-hidden="true">/</kbd>
    </Link>
    <button ref={trigger} type="button" className="menu-trigger" aria-label={t.nav.openMenuAria} aria-haspopup="dialog" aria-controls="site-menu"
      onClick={() => { previousOverflow.current = document.body.style.overflow; document.body.style.overflow = "hidden"; dialog.current?.showModal(); }}>
      <span aria-hidden="true" className="menu-lines" /><span>{t.nav.menu}</span>
    </button>
    <dialog id="site-menu" ref={dialog} aria-labelledby="site-menu-title" className="site-drawer"
      onClose={() => { restoreScrolling(); trigger.current?.focus(); }}
      onClick={event => { if (event.target === dialog.current) dialog.current.close(); }}>
      <div className="drawer-content">
        <header><h2 id="site-menu-title">{t.nav.drawerTitle}</h2><button type="button" aria-label={t.nav.closeMenuAria} onClick={() => dialog.current?.close()}>×</button></header>
        <p className="drawer-group-label">{t.nav.catalogGroup}</p>
        <nav aria-label={t.nav.catalogGroup}>{catalog.map(item)}{item({ href: "/search", label: t.nav.siteSearch })}</nav>
        <p className="drawer-group-label">{t.nav.moreGroup}</p>
        <nav aria-label={t.nav.moreGroup}>{more.map(item)}</nav>
        <p className="drawer-group-label">{t.nav.languageGroup}</p>
        <LanguageSwitcher variant="drawer" />
      </div>
    </dialog>
  </div>;
}
