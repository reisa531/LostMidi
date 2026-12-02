import type { Metadata, Viewport } from "next";
import { installedSite } from "@/lib/install/state";
import { browserOrigin } from "@/lib/install/config";
import { siteOgImage } from "@/lib/seo";
import { CookiePreferences } from "@/components/cookie-notice";
import "./globals.css";

export const viewport: Viewport = {
  themeColor: "#efe6d2",
  width: "device-width",
  initialScale: 1,
};

export async function generateMetadata(): Promise<Metadata> {
  const site = await installedSite();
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
      locale: "zh_CN",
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

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="zh-CN"><body className="antialiased">
    <a href="#main" className="sr-only fixed left-4 top-4 z-50 border border-foreground bg-surface px-4 py-2 text-sm font-medium text-foreground shadow-sm focus:not-sr-only">跳至正文</a>
    <CookiePreferences>{children}</CookiePreferences>
  </body></html>;
}
