"use client";

import { useRef, useState } from "react";

export function CitationLink({ href }: { href: string }) {
  const link = useRef<HTMLAnchorElement>(null);
  const [message, setMessage] = useState("");

  async function copyLink() {
    if (!link.current) return;
    try {
      await navigator.clipboard.writeText(link.current.href);
      setMessage("已复制永久链接");
    } catch {
      setMessage("无法自动复制，请手动复制链接地址。");
    }
  }

  return <div className="space-y-2">
    <p className="font-mono text-xs [overflow-wrap:anywhere]">
      <a className="archive-link" href={href} ref={link}>{href}</a>
    </p>
    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
      <button className="archive-link cursor-pointer" type="button" onClick={copyLink}>复制永久链接</button>
      <span className="text-xs text-muted" role="status">{message}</span>
    </div>
  </div>;
}
