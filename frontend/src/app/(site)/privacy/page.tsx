import Link from "next/link";
import type { Metadata } from "next";
import { Section } from "@/components/archive";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { CookieDetails } from "@/components/cookie-notice";
import { pageMetadata } from "@/lib/seo";
import { getServerI18n } from "@/lib/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const { locale, t } = await getServerI18n();
  return pageMetadata({
    title: t.privacy.metaTitle,
    description: t.privacy.metaDesc,
    path: "/privacy",
    locale,
  });
}

export default async function PrivacyPage() {
  const { locale, t } = await getServerI18n();
  return <article className="reading-page">
    <Breadcrumbs locale={locale} items={[{ name: t.common.home, path: "/" }, { name: t.privacy.title, path: "/privacy" }]} />
    <header className="record-header">
      <p className="eyebrow">POLICY / PRIVACY</p>
      <h1 className="my-3 font-serif text-4xl">{t.privacy.title}</h1>
      <p className="text-muted">{t.privacy.lead}</p>
    </header>
    <p className="mb-6"><CookieDetails /></p>
    <Section title={t.privacy.storedHeading}>
      <p><strong>{t.privacy.storedSessionTitle}</strong> — {t.privacy.storedSessionBody}</p>
      <p><strong>{t.privacy.storedConsentTitle}</strong> — {t.privacy.storedConsentBody}</p>
      <p><strong>{t.privacy.storedLocaleTitle}</strong> — {t.privacy.storedLocaleBody}</p>
      <p><strong>{t.privacy.storedRegisterTitle}</strong> — {t.privacy.storedRegisterBody}</p>
    </Section>
    <Section title={t.privacy.optionalHeading}>
      <p><strong>{t.privacy.analyticsTitle}</strong> — {t.privacy.analyticsBody}</p>
      <p><strong>{t.privacy.videoTitle}</strong> — {t.privacy.videoBody}</p>
    </Section>
    <Section title={t.privacy.changeHeading}>
      <p>{t.privacy.changeBody}</p>
      <Link className="archive-link" href="/about#contact">{t.privacy.contactLink}</Link>
    </Section>
  </article>;
}
