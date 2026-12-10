"use client";

import { useRef, useState } from "react";
import { useI18n } from "@/components/i18n-provider";

export function CitationLink({ href }: { href: string }) {
  const { t } = useI18n();
  const link = useRef<HTMLAnchorElement>(null);
  const [message, setMessage] = useState("");

  async function copyLink() {
    if (!link.current) return;
    try {
      await navigator.clipboard.writeText(link.current.href);
      setMessage(t.midiDetail.permalinkCopied);
    } catch {
      setMessage(t.midiDetail.permalinkCopyFailed);
    }
  }

  return <div className="space-y-2">
    <p className="font-mono text-xs [overflow-wrap:anywhere]">
      <a className="archive-link" href={href} ref={link}>{href}</a>
    </p>
    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
      <button className="archive-link cursor-pointer" type="button" onClick={copyLink}>{t.midiDetail.copyPermalink}</button>
      <span className="text-xs text-muted" role="status">{message}</span>
    </div>
  </div>;
}
