"use client";

import { useEffect, useState } from "react";
import { useI18n } from "./i18n-provider";

export function BackToTop() {
  const { t } = useI18n();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 520);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return <button
    type="button"
    className="back-to-top"
    aria-label={t.common.backToTop}
    title={t.common.backToTop}
    onClick={() => {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
    }}>
    <span aria-hidden="true">↑</span>
    <span className="sr-only">{t.common.backToTop}</span>
  </button>;
}
