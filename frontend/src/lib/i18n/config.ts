export type Locale = "zh" | "ja" | "en";

export const LOCALES: readonly Locale[] = ["zh", "ja", "en"] as const;
export const DEFAULT_LOCALE: Locale = "zh";
export const LOCALE_COOKIE = "lostmidi_locale";

export const LOCALE_META: Record<Locale, { label: string; short: string; htmlLang: "zh-CN" | "ja" | "en"; ogLocale: "zh_CN" | "ja_JP" | "en_US" }> = {
  zh: { label: "中文", short: "中", htmlLang: "zh-CN", ogLocale: "zh_CN" },
  ja: { label: "日本語", short: "日", htmlLang: "ja", ogLocale: "ja_JP" },
  en: { label: "English", short: "EN", htmlLang: "en", ogLocale: "en_US" },
};

export function normalizeLocale(value?: string | null): Locale {
  if (!value) return DEFAULT_LOCALE;
  const lower = value.trim().toLowerCase();
  if (lower === "ja" || lower.startsWith("ja-")) return "ja";
  if (lower === "en" || lower.startsWith("en-")) return "en";
  if (lower === "zh" || lower.startsWith("zh-")) return "zh";
  return DEFAULT_LOCALE;
}

export function htmlLang(locale: Locale): "zh-CN" | "ja" | "en" {
  return LOCALE_META[locale].htmlLang;
}

export function ogLocale(locale: Locale): "zh_CN" | "ja_JP" | "en_US" {
  return LOCALE_META[locale].ogLocale;
}

export function formatNumber(value: number, locale: Locale): string {
  return value.toLocaleString(htmlLang(locale));
}
