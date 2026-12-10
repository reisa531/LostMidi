import Link from "next/link";
import { getServerI18n } from "@/lib/i18n/server";

export default async function NotFound() {
  const { t } = await getServerI18n();
  return <section className="mx-auto flex min-h-[65vh] max-w-3xl flex-col justify-center px-5 py-12">
    <div className="border border-line border-t-4 border-t-accent bg-surface p-8 shadow-xs sm:p-10">
      <p className="eyebrow">404 / NOT FOUND</p>
      <p aria-hidden="true" className="mt-3 font-serif text-6xl font-bold tracking-tight text-accent/25 sm:text-7xl">404</p>
      <h1 className="mt-2 font-serif text-3xl font-bold leading-tight sm:text-4xl">{t.notFound.title}</h1>
      <p className="mt-4 max-w-xl text-sm leading-7 text-muted">{t.notFound.description}</p>
      <div className="mt-7 flex flex-wrap gap-3">
        <Link href="/" className="inline-flex min-h-11 items-center bg-accent px-5 text-sm font-medium text-white transition hover:bg-foreground">{t.notFound.backHome}</Link>
        <Link href="/search" className="inline-flex min-h-11 items-center border border-line bg-white px-5 text-sm font-medium text-accent transition hover:border-accent">{t.notFound.searchArchive}</Link>
        <Link href="/midis" className="inline-flex min-h-11 items-center px-3 text-sm archive-link">{t.notFound.browseMidis}</Link>
      </div>
    </div>
  </section>;
}
