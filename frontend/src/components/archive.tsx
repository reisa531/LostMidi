import Link from "next/link";
import type { ArchiveStatus, Credit } from "@/lib/api/types";
import type { Locale } from "@/lib/i18n/config";
import { getMessages } from "@/lib/i18n/messages";

export function roleName(role: string, locale: Locale = "zh") {
  return getMessages(locale).roles[role] ?? role;
}
export function copyrightLabel(value: string | null, locale: Locale = "zh") {
  const m = getMessages(locale).copyright;
  return m[value ?? "unknown"] ?? m.unknown;
}
export function distributionLabel(value: string | null, locale: Locale = "zh") {
  const m = getMessages(locale).distribution;
  return m[value ?? "unknown"] ?? m.unknown;
}
export function Status({ status, locale = "zh" }: { status: ArchiveStatus; locale?: Locale }) {
  const label = getMessages(locale).status[status]?.label ?? status;
  return <span className="archive-status" data-status={status}>{label}</span>;
}
export function Credits({ credits, locale = "zh" }: { credits: Credit[]; locale?: Locale }) {
  const t = getMessages(locale);
  return credits.length ? <ul className="space-y-2">{credits.map(c => <li key={`${c.person_id}-${c.role}`}>
    <Link className="archive-link" href={`/people/${c.person_id}`}>{c.display_name}</Link>
    <span className="ml-2 text-xs text-muted">{roleName(c.role, locale)}</span>
  </li>)}</ul> : <p className="text-muted">{t.common.authorPending}</p>;
}
export function Section({ title, children, id }: { title: string; id?: string; children: React.ReactNode }) {
  return <section id={id} className="record-section border-t border-line py-8"><h2 className="mb-5 font-serif text-2xl">{title}</h2><div className="space-y-5 text-sm leading-7">{children}</div></section>;
}
export function Unavailable({ locale = "zh" }: { locale?: Locale }) {
  const t = getMessages(locale);
  return <section><p className="eyebrow">{t.common.unavailableEyebrow}</p><h1 className="my-6 font-serif text-3xl">{t.common.unavailableTitle}</h1>
    <p className="text-muted">{t.common.unavailableDesc}</p><Link className="archive-link mt-6 inline-block" href="/">{t.common.backHome}</Link></section>;
}
export function ExternalSource({ url, label }: { url: string | null; label: string }) {
  if (!url) return null;
  let valid = false;
  try { valid = ["http:", "https:"].includes(new URL(url).protocol); } catch { /* Plain text for malformed historical URLs. */ }
  return valid ? <a className="archive-link break-all" href={url} rel="noreferrer" target="_blank">{label} ↗</a> : <span className="break-all">{url}</span>;
}
export function dateLabel(value: string | null, locale: Locale = "zh") {
  return value ? value.slice(0, 10) : getMessages(locale).common.dateUnknown;
}
