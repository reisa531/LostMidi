"use client";
import { useState } from "react";

import { useCookiePreferences } from "./cookie-notice";
import { useI18n } from "./i18n-provider";

export function BilibiliVideo({ source, link }: { source: string; link: string }) {
  const { video, openSettings } = useCookiePreferences();
  const { t } = useI18n();
  if (video) return <AllowedVideo source={source} link={link} />;
  return <span className="bili-film"><button type="button" onClick={openSettings}>{t.bilibili.setPreference}</button>
    <a className="archive-link" href={link} target="_blank" rel="noopener noreferrer">{t.bilibili.watchOnBili}</a></span>;
}

function AllowedVideo({ source, link }: { source: string; link: string }) {
  const [loaded, setLoaded] = useState(false);
  const { t } = useI18n();
  return <span className="bili-film">{loaded ? <iframe title={t.bilibili.iframeTitle} src={source} allowFullScreen referrerPolicy="strict-origin-when-cross-origin" /> :
    <button type="button" onClick={() => setLoaded(true)}>{t.bilibili.loadVideo}</button>}
    <a className="archive-link" href={link} target="_blank" rel="noopener noreferrer">{t.bilibili.watchOnBili}</a></span>;
}
