import type { Metadata, Viewport } from "next";
import { installedSite } from "@/lib/install/state";
import { browserOrigin } from "@/lib/install/config";
import { siteOgImage } from "@/lib/seo";
import { CookiePreferences } from "@/components/cookie-notice";
import { LocaleProvider } from "@/components/i18n-provider";
import { htmlLang, ogLocale } from "@/lib/i18n/config";
import { getServerI18n } from "@/lib/i18n/server";
import "./globals.css";

export const viewport: Viewport = {
  themeColor: "#efe6d2",
  width: "device-width",
  initialScale: 1,
};

export async function generateMetadata(): Promise<Metadata> {
  const [site, { locale }] = await Promise.all([installedSite(), getServerI18n()]);
  const origin = browserOrigin(process.env.ADMIN_ORIGIN ?? "") ?? undefined;
  return {
    metadataBase: origin ? new URL(origin) : undefined,
    title: { default: site.name, template: `%s · ${site.name}` },
    description: site.description,
    applicationName: site.name,
    category: "music",
    formatDetection: { telephone: false },
    alternates: { canonical: "/" },
    openGraph: {
      type: "website",
      siteName: site.name,
      title: site.name,
      description: site.description,
      url: origin ?? undefined,
      locale: ogLocale(locale),
      images: siteOgImage(site.name),
    },
    twitter: {
      card: "summary_large_image",
      title: site.name,
      description: site.description,
      images: ["/opengraph-image"],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
  };
}

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const { locale, t } = await getServerI18n();
  return <html lang={htmlLang(locale)}><body className="antialiased">
    <LocaleProvider locale={locale}>
      <a href="#main" className="sr-only fixed left-4 top-4 z-50 border border-foreground bg-surface px-4 py-2 text-sm font-medium text-foreground shadow-sm focus:not-sr-only">{t.skipToMain}</a>
      <CookiePreferences>{children}</CookiePreferences>
    </LocaleProvider>
  </body></html>;
}
