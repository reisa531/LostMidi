import Link from "next/link";
import { installedSite, requireInstallation } from "@/lib/install/state";
import { SiteNavigation } from "@/components/site-navigation";
import { ArchiveMark } from "@/components/archive-brand";
import { CookieDetails } from "@/components/cookie-notice";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const installed = await requireInstallation();
  const site = installed ?? await installedSite();
  return <div className="public-site">
    <header className="masthead"><div className="site-width masthead-inner">
      <Link href="/" className="wordmark" aria-label={site.name + " 首页"}><ArchiveMark /><span>{site.name}</span></Link>
      <SiteNavigation />
    </div></header>
    <main id="main" className="site-width public-main">
      {!installed && <p role="status" className="mb-6 border border-amber-700/30 border-l-4 border-l-amber-700 bg-amber-50/90 p-4 text-sm text-amber-950">档案服务暂时不可用。关于与联系信息仍可查看。</p>}
      {children}
    </main>
    <footer className="site-footer">
      <div className="site-width">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link className="wordmark" href="/"><ArchiveMark /><span>{site.name}</span></Link>
            <p>{site.description}</p>
          </div>
          <nav className="footer-col" aria-label="馆藏目录">
            <h2>馆藏目录</h2>
            <ul>
              <li><Link href="/midis">MIDI 目录</Link></li>
              <li><Link href="/people">人物索引</Link></li>
              <li><Link href="/recovery">寻回记录</Link></li>
              <li><Link href="/articles">档案文章</Link></li>
            </ul>
          </nav>
          <nav className="footer-col" aria-label="探索与工具">
            <h2>探索与工具</h2>
            <ul>
              <li><Link href="/overview">档案总览</Link></li>
              <li><Link href="/map">关系图谱</Link></li>
              <li><Link href="/search">站内搜索</Link></li>
              <li><a href="/sitemap.xml">站点地图 (XML)</a></li>
            </ul>
          </nav>
          <nav className="footer-col" aria-label="关于与维护">
            <h2>关于与维护</h2>
            <ul>
              <li><Link href="/about">关于本档案</Link></li>
              <li><Link href="/changelog">更新日志</Link></li>
              <li><Link href="/privacy">隐私与 Cookie</Link></li>
              <li><Link href="/about#contact">联系站长</Link></li>
              <li><Link href="/admin">成员工作台 ↗</Link></li>
            </ul>
          </nav>
        </div>
        <div className="footer-bottom">
          <p>{site.name} · 早期网络 MIDI 数字档案与寻回记录</p>
          <div className="footer-bottom-tools">
            <CookieDetails />
            <Link href="/about#archive-cite">引用方式</Link>
            <Link href="/about#join">参与线索核查</Link>
          </div>
        </div>
      </div>
    </footer>
  </div>;
}
