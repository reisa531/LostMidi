"use client";

import Link from "next/link";
import { Analytics } from "@vercel/analytics/next";
import type { BeforeSendEvent } from "@vercel/analytics";
import { createContext, useContext, useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { useI18n } from "./i18n-provider";

const cookie = "lostmidi_consent";
const changed = "lostmidi:consent-change";
const lifetime = 180 * 86400;
type Choices = { analytics: boolean; video: boolean };
const necessary = { analytics: false, video: false };
const everything = { analytics: true, video: true };

function receipt() {
  const raw = document.cookie.split("; ").find(part => part.startsWith(cookie + "="))?.slice(cookie.length + 1);
  if (!raw || !/^v1\.[01][01]\.\d{10}$/.test(raw)) return "";
  const age = Date.now() / 1000 - Number(raw.split(".")[2]);
  return age >= 0 && age < lifetime ? raw : "";
}

function subscribe(listener: () => void) {
  const channel = typeof BroadcastChannel === "function" ? new BroadcastChannel(changed) : null;
  channel?.addEventListener("message", listener);
  window.addEventListener(changed, listener);
  window.addEventListener("focus", listener);
  window.addEventListener("pageshow", listener);
  return () => {
    channel?.close();
    window.removeEventListener(changed, listener);
    window.removeEventListener("focus", listener);
    window.removeEventListener("pageshow", listener);
  };
}

function filterEvent(event: BeforeSendEvent) {
  return receipt().split(".")[1]?.[0] === "1" ? event : null;
}

const Consent = createContext({ video: false, openSettings: () => {} });
export const useCookiePreferences = () => useContext(Consent);

export function CookieDetails() {
  const { openSettings } = useCookiePreferences();
  const { t } = useI18n();
  return <button type="button" className="underline underline-offset-4" onClick={openSettings}>{t.cookie.settingsButton}</button>;
}

export function CookiePreferences({ children }: { children: ReactNode }) {
  const { t } = useI18n();
  const saved = useSyncExternalStore(subscribe, receipt, () => "");
  const flags = saved.split(".")[1];
  const analytics = flags?.[0] === "1";
  const video = flags?.[1] === "1";
  const [draft, setDraft] = useState<Choices>(necessary);
  const [error, setError] = useState("");
  const [dismissed, setDismissed] = useState(false);
  const panel = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (!saved) return;
    const expires = (Number(saved.split(".")[2]) + lifetime) * 1000;
    // Browser timeouts are capped at about 25 days.
    const timer = window.setInterval(() => {
      if (Date.now() >= expires) window.dispatchEvent(new Event(changed));
    }, 60000);
    return () => window.clearInterval(timer);
  }, [saved]);

  function openSettings() {
    setDraft({ analytics, video });
    setError("");
    panel.current?.showModal();
  }

  function save(choices: Choices) {
    const value = `v1.${Number(choices.analytics)}${Number(choices.video)}.${Math.floor(Date.now() / 1000)}`;
    const attrs = "; Path=/; SameSite=Lax" + (location.protocol === "https:" ? "; Secure" : "");
    document.cookie = cookie + "=" + value + "; Max-Age=" + lifetime + attrs;
    document.cookie = "lostmidi-cookie-notice=; Max-Age=0" + attrs;
    if (receipt() !== value && (choices.analytics || choices.video)) {
      setError(t.cookie.saveError);
      return;
    }
    setError("");
    setDismissed(!receipt());
    panel.current?.close();
    window.dispatchEvent(new Event(changed));
    if (typeof BroadcastChannel === "function") {
      const channel = new BroadcastChannel(changed);
      channel.postMessage("updated");
      channel.close();
    }
  }

  return <Consent.Provider value={{ video, openSettings }}>
    {children}
    {analytics && <Analytics beforeSend={filterEvent} />}
    {!saved && !dismissed && <aside className="cookie-banner" aria-labelledby="cookie-heading">
      <div className="cookie-wrap"><div>
        <h2 id="cookie-heading">{t.cookie.bannerHeading}</h2>
        <p>{t.cookie.bannerBody} <Link href="/privacy">{t.cookie.privacyLink}</Link></p>
      </div><div className="cookie-actions">
        <button type="button" onClick={() => save(everything)}>{t.cookie.acceptAll}</button>
        <button type="button" onClick={() => save(necessary)}>{t.cookie.rejectAll}</button>
        <button type="button" onClick={openSettings}>{t.cookie.customize}</button>
      </div></div>
      {error && <p role="alert">{error}</p>}
    </aside>}
    <dialog ref={panel} className="cookie-panel" aria-labelledby="cookie-settings-title">
      <h2 id="cookie-settings-title">{t.cookie.dialogTitle}</h2>
      <p>{t.cookie.dialogIntro}</p>
      <div className="cookie-option"><strong>{t.cookie.necessaryTitle}</strong><span>{t.cookie.necessaryAlways}</span><p>{t.cookie.necessaryDesc}</p></div>
      <label className="cookie-option"><strong>{t.cookie.analyticsTitle}</strong><input type="checkbox" checked={draft.analytics} onChange={e => setDraft({ ...draft, analytics: e.target.checked })} />
        <span className="cookie-desc">{t.cookie.analyticsDesc}</span></label>
      <label className="cookie-option"><strong>{t.cookie.videoTitle}</strong><input type="checkbox" checked={draft.video} onChange={e => setDraft({ ...draft, video: e.target.checked })} />
        <span className="cookie-desc">{t.cookie.videoDesc}</span></label>
      <Link href="/privacy" onClick={() => panel.current?.close()}>{t.cookie.privacyLink}</Link>
      {error && <p role="alert">{error}</p>}
      <div className="cookie-actions"><button type="button" onClick={() => save(draft)}>{t.cookie.save}</button>
        <button type="button" onClick={() => save(necessary)}>{t.cookie.rejectAll}</button>
        <button type="button" onClick={() => panel.current?.close()}>{t.cookie.cancel}</button></div>
    </dialog>
  </Consent.Provider>;
}
