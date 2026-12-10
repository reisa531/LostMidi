"use client";

import { createContext, useContext, useState, useTransition, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { DEFAULT_LOCALE, LOCALES, LOCALE_COOKIE, LOCALE_META, type Locale } from "@/lib/i18n/config";
import { getMessages, type Messages } from "@/lib/i18n/messages";

type I18nContextValue = {
  locale: Locale;
  t: Messages;
  pending: boolean;
  setLocale: (next: Locale) => void;
};

const I18nContext = createContext<I18nContextValue>({
  locale: DEFAULT_LOCALE,
  t: getMessages(DEFAULT_LOCALE),
  pending: false,
  setLocale: () => {},
});

export function LocaleProvider({ locale: initialLocale, children }: { locale: Locale; children: ReactNode }) {
  const router = useRouter();
  const [locale, setLocalState] = useState<Locale>(initialLocale);
  const [pending, startTransition] = useTransition();

  function setLocale(next: Locale) {
    if (next === locale) return;
    const attrs = "; Path=/; Max-Age=31536000; SameSite=Lax" + (typeof location !== "undefined" && location.protocol === "https:" ? "; Secure" : "");
    document.cookie = `${LOCALE_COOKIE}=${next}${attrs}`;
    document.documentElement.lang = LOCALE_META[next].htmlLang;
    setLocalState(next);
    startTransition(() => {
      router.refresh();
    });
  }

  return <I18nContext.Provider value={{ locale, t: getMessages(locale), pending, setLocale }}>
    {children}
  </I18nContext.Provider>;
}

export function useI18n() {
  return useContext(I18nContext);
}

export function LanguageSwitcher({ variant = "header" }: { variant?: "header" | "drawer" | "footer" }) {
  const { locale, t, pending, setLocale } = useI18n();
  return <div role="group" aria-label={t.nav.languageSwitcherAria} className={`lang-switcher lang-switcher--${variant}`} data-pending={pending ? "true" : undefined}>
    {LOCALES.map(code => {
      const active = code === locale;
      return <button
        key={code}
        type="button"
        lang={LOCALE_META[code].htmlLang}
        aria-pressed={active}
        disabled={pending}
        onClick={() => setLocale(code)}
        className={active ? "is-active" : undefined}
        title={LOCALE_META[code].label}
      >
        {variant === "header" ? LOCALE_META[code].short : LOCALE_META[code].label}
      </button>;
    })}
  </div>;
}
