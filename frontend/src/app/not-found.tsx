import Link from "next/link";

export default function NotFound() {
  return <section className="mx-auto flex min-h-[65vh] max-w-3xl flex-col justify-center px-5 py-12">
    <div className="border border-line border-t-4 border-t-accent bg-surface p-8 shadow-xs sm:p-10">
      <p className="eyebrow">404 / NOT FOUND</p>
      <p aria-hidden="true" className="mt-3 font-serif text-6xl font-bold tracking-tight text-accent/25 sm:text-7xl">404</p>
      <h1 className="mt-2 font-serif text-3xl font-bold leading-tight sm:text-4xl">这条线索暂无对应页面</h1>
      <p className="mt-4 max-w-xl text-sm leading-7 text-muted">地址有误、档案已移走，或内容尚未收录。可返回目录查找，或按标题、人物搜索。</p>
      <div className="mt-7 flex flex-wrap gap-3">
        <Link href="/" className="inline-flex min-h-11 items-center bg-accent px-5 text-sm font-medium text-white transition hover:bg-foreground">返回首页</Link>
        <Link href="/search" className="inline-flex min-h-11 items-center border border-line bg-white px-5 text-sm font-medium text-accent transition hover:border-accent">搜索档案</Link>
        <Link href="/midis" className="inline-flex min-h-11 items-center px-3 text-sm archive-link">浏览 MIDI 目录 →</Link>
      </div>
    </div>
  </section>;
}
