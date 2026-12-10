import Link from "next/link";
import type { Metadata } from "next";
import { Section } from "@/components/archive";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { getUsefulLinks } from "@/lib/api/useful-links";
import { installedSite } from "@/lib/install/state";
import { jsonLd, pageMetadata, siteOrigin } from "@/lib/seo";
import { aboutPageSchema } from "@/lib/schema";
import { getServerI18n } from "@/lib/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const { locale, t } = await getServerI18n();
  return pageMetadata({
    title: t.about.metaTitle,
    description: t.about.metaDesc,
    path: "/about",
    ogAlt: `${t.about.metaTitle} · Lost MIDI Archive`,
    keywords: ["Lost MIDI Archive", t.about.metaTitle],
    locale,
  });
}

export default async function AboutPage() {
  const [usefulLinks, site, { locale, t }] = await Promise.all([getUsefulLinks().catch(() => []), installedSite(), getServerI18n()]);
  const contacts = [
    { name: "dzhes", role: t.about.roleOwner, email: "reisa531@outlook.com" },
    { name: "chengzhi111", role: t.about.roleAdmin, email: "b132477293@qq.com" },
  ];
  const origin = siteOrigin() ?? undefined;
  const structuredData = aboutPageSchema({
    origin,
    siteName: site.name,
    description: t.about.metaDesc,
    emails: contacts.map(c => c.email),
  });
  const [p3a, p3lost, p3b, p3ver, p3c, p3arch, p3d] = t.about.introP3Parts;

  return <article className="reading-page">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(structuredData) }} />
    <Breadcrumbs locale={locale} items={[{ name: t.common.home, path: "/" }, { name: t.about.metaTitle, path: "/about" }]} />
    <header className="record-header">
      <p className="eyebrow">{t.about.eyebrow}</p>
      <h1 className="mt-3 font-serif text-4xl">{t.about.title}</h1>
    </header>
    <nav aria-label={t.about.navAria} className="about-links"><a href="#about-intro">{t.about.navIntro}</a><a href="#archive-rights">{t.about.navRights}</a><a href="#archive-cite">{t.about.navCite}</a><a href="#join">{t.about.navJoin}</a><a href="#contact">{t.about.navContact}</a></nav>
    <section aria-labelledby="about-intro" className="mb-10 border border-line border-t-3 border-t-foreground bg-surface p-6 shadow-xs">
      <h2 id="about-intro" className="font-serif text-xl font-bold">{t.about.introHeading}</h2>
      <div className="mt-3 space-y-4 leading-8 text-muted">
        <p>{t.about.introP1}</p>
        <p>{t.about.introP2}</p>
        <p>{p3a}<strong className="font-semibold text-foreground">{p3lost}</strong>{p3b}<strong className="font-semibold text-foreground">{p3ver}</strong>{p3c}<strong className="font-semibold text-foreground">{p3arch}</strong>{p3d}</p>
      </div>
    </section>
    <Section title={t.about.rightsHeading} id="archive-rights"><p>{t.about.rightsBody}</p></Section>
    <Section title={t.about.reviewHeading}>
      <p>{t.about.reviewP1Before}<Link href="/changelog" className="archive-link">{t.about.reviewP1Link}</Link>{t.about.reviewP1After}</p>
      <p>{t.about.reviewP2}</p>
    </Section>
    <Section title={t.about.citeHeading} id="archive-cite">
      <p>{t.about.citeP1Before}<Link href="/midis" className="archive-link">{t.about.citeP1Link}</Link>{t.about.citeP1After}</p>
      <p className="border border-line border-l-4 border-l-accent bg-surface px-4 py-3 font-mono text-xs shadow-xs [overflow-wrap:anywhere]">{t.about.citeExample}</p>
      <p>{t.about.citeP2}</p>
    </Section>
    <section id="join" aria-labelledby="join-title" className="scroll-mt-20 border-t border-line py-10">
      <p className="eyebrow">CONTRIBUTE / JOIN US</p>
      <h2 id="join-title" className="mt-2 font-serif text-3xl font-bold">{t.about.joinTitle}</h2>
      <p className="mt-4 leading-8 text-muted">{t.about.joinLead}</p>
      <ol className="mt-7 grid gap-3.5 sm:grid-cols-3">{t.about.steps.map(([step, title, description]) => <li key={step} className="border border-line border-t-2 border-t-accent bg-surface p-5 shadow-xs">
        <span className="font-mono text-xs font-bold text-accent">{step}</span>
        <h3 className="mt-1.5 font-serif text-lg font-bold">{title}</h3>
        <p className="mt-2 text-sm leading-7 text-muted">{description}</p>
      </li>)}</ol>
      <details className="group mt-7 border border-line bg-surface shadow-xs"><summary className="flex cursor-pointer list-none items-center justify-between px-5 py-4 font-medium marker:hidden transition hover:bg-wash/40">{t.about.usefulLinksSummary} <span aria-hidden="true" className="text-accent transition-transform group-open:rotate-180">⌄</span></summary><div className="border-t border-line px-5 py-4">{usefulLinks.length ? <ul className="space-y-4">{usefulLinks.map(link => <li key={link.id}><a href={link.url} target="_blank" rel="noopener noreferrer" className="archive-link font-medium">{link.title} ↗</a>{link.description && <p className="mt-1 text-sm leading-6 text-muted">{link.description}</p>}</li>)}</ul> : <p className="text-sm text-muted">{t.about.usefulLinksEmpty}</p>}</div></details>
    </section>
    <section id="contact" aria-labelledby="contact-title" className="mt-8 scroll-mt-20 border border-line border-t-3 border-t-foreground bg-surface p-6 shadow-xs">
      <p className="eyebrow">CONTACT</p>
      <h2 id="contact-title" className="mt-2 font-serif text-2xl font-bold">{t.about.contactTitle}</h2>
      <ul className="mt-5 space-y-3">{contacts.map(contact => <li key={contact.name} className="flex flex-wrap items-baseline justify-between gap-2 border-t border-line pt-3.5"><span className="font-medium">{contact.name} · <span className="text-muted">{contact.role}</span></span><a className="archive-link font-mono text-sm" href={`mailto:${contact.email}`}>{contact.email}</a></li>)}</ul>
    </section>
  </article>;
}
