import Link from "next/link";
import { installedSite, requireInstallation } from "@/lib/install/state";
import { SiteNavigation } from "@/components/site-navigation";
import { ArchiveMark } from "@/components/archive-brand";
import { CookieDetails } from "@/components/cookie-notice";
import { LanguageSwitcher } from "@/components/i18n-provider";
import { BackToTop } from "@/components/back-to-top";
import { getServerI18n } from "@/lib/i18n/server";
export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const [installed, { t }] = await Promise.all([requireInstallation(), getServerI18n()]);
  const site = installed ?? await installedSite();
  return <div className="public-site">
    <header className="masthead"><div className="site-width masthead-inner">
      <Link href="/" className="wordmark" aria-label={`${site.name} ${t.nav.homeAriaSuffix}`}><ArchiveMark /><span>{site.name}</span></Link>
      <SiteNavigation />
    </div></header>
    <main id="main" className="site-width public-main">
      {!installed && <p role="status" className="mb-6 border border-amber-700/30 border-l-4 border-l-amber-700 bg-amber-50/90 p-4 text-sm text-amber-950">{t.serviceUnavailableBanner}</p>}
      {children}
    </main>
    <footer className="site-footer">
      <div className="site-width">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link className="wordmark" href="/"><ArchiveMark /><span>{site.name}</span></Link>
            <p>{site.description}</p>
          </div>
          <nav className="footer-col" aria-label={t.footer.catalogHeading}>
            <h2>{t.footer.catalogHeading}</h2>
            <ul>
              <li><Link href="/midis">{t.footer.midis}</Link></li>
              <li><Link href="/people">{t.footer.people}</Link></li>
              <li><Link href="/recovery">{t.footer.recovery}</Link></li>
              <li><Link href="/articles">{t.footer.articles}</Link></li>
            </ul>
          </nav>
          <nav className="footer-col" aria-label={t.footer.exploreHeading}>
            <h2>{t.footer.exploreHeading}</h2>
            <ul>
              <li><Link href="/overview">{t.footer.overview}</Link></li>
              <li><Link href="/map">{t.footer.map}</Link></li>
              <li><Link href="/search">{t.footer.search}</Link></li>
              <li><a href="/sitemap.xml">{t.footer.sitemap}</a></li>
            </ul>
          </nav>
          <nav className="footer-col" aria-label={t.footer.aboutHeading}>
            <h2>{t.footer.aboutHeading}</h2>
            <ul>
              <li><Link href="/about">{t.footer.about}</Link></li>
              <li><Link href="/changelog">{t.footer.changelog}</Link></li>
              <li><Link href="/privacy">{t.footer.privacy}</Link></li>
              <li><Link href="/about#contact">{t.footer.contact}</Link></li>
              <li><Link href="/admin">{t.footer.adminWorkspace}</Link></li>
            </ul>
          </nav>
        </div>
        <div className="footer-bottom">
          <p>{site.name} · {t.siteTagline}</p>
          <div className="footer-bottom-tools">
            <LanguageSwitcher variant="footer" />
            <CookieDetails />
            <Link href="/about#archive-cite">{t.footer.citeLink}</Link>
            <Link href="/about#join">{t.footer.joinLink}</Link>
          </div>
        </div>
      </div>
    </footer>
    <BackToTop />
  </div>;
}
