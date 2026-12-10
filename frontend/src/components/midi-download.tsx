"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { fetchStaffFile, type StaffFile } from "@/lib/staff-file";
import { useI18n } from "@/components/i18n-provider";


type DownloadState = { kind: "idle" | "loading" | "success" | "error"; message: string };

export type DownloadFile = { id: string; filename: string; staffFile?: StaffFile };
type DownloadProps = { slug: string } & (DownloadFile | {
  title: string; loadFiles: (signal: AbortSignal) => Promise<DownloadFile[]>;
});

export function MidiDownload(props: DownloadProps) {
  const { t } = useI18n();
  const { slug } = props;
  const catalog = "loadFiles" in props;
  const [versions, setVersions] = useState<DownloadFile[]>([]);
  const [selected, setSelected] = useState("");
  const versionPicker = useRef<HTMLSelectElement>(null);
  const downloadButton = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (versions.length > 1) versionPicker.current?.focus();
  }, [versions]);
  const [state, setState] = useState<DownloadState>({ kind: "idle", message: "" });
  const inFlight = useRef<AbortController | null>(null);

  useEffect(() => () => {
    inFlight.current?.abort();
    inFlight.current = null;
  }, []);

  async function download() {
    if (inFlight.current) return;
    const controller = new AbortController();
    inFlight.current = controller;
    setState({ kind: "loading", message: t.catalog.downloadLoading });
    let timedOut = false;
    let failureMessage = t.catalog.downloadFailed;
    const timer = window.setTimeout(() => { timedOut = true; controller.abort(); }, 120_000);
    try {
      let file: DownloadFile;
      if (catalog) {
        const options = versions.length ? versions : await props.loadFiles(controller.signal);
        controller.signal.throwIfAborted();
        if (!options.length) {
          setState({ kind: "error", message: t.catalog.noDownload });
          return;
        }
        if (options.length > 1 && !selected) {
          setVersions(options);
          setSelected(options[0].id);
          setState({ kind: "idle", message: t.catalog.selectVersion });
          return;
        }
        file = options.find(option => option.id === selected) ?? options[0];
      } else {
        file = props;
      }
      const { id, filename, staffFile } = file;
      let blob: Blob;
      if (staffFile) {
        failureMessage = t.catalog.downloadStaffFailed;
        blob = await fetchStaffFile(staffFile, controller.signal);
      } else {
        const response = await fetch(`/api/midis/${encodeURIComponent(slug)}/files/${encodeURIComponent(id)}/download`, {
          cache: "no-store", credentials: "omit", redirect: "error", signal: controller.signal,
          headers: { Accept: "application/octet-stream" },
        });
        failureMessage = t.catalog.downloadErrors[response.status] ?? t.catalog.downloadInvalid;
        const lengthHeader = response.headers.get("Content-Length");
        const length = Number(lengthHeader);
        if (response.status !== 200 || response.headers.get("Content-Type")?.toLowerCase() !== "application/octet-stream"
          || !lengthHeader || !/^[1-9][0-9]{0,7}$/.test(lengthHeader) || length > 20_000_000) {
          void response.body?.cancel().catch(() => {});
          throw new Error("Invalid download response");
        }
        blob = await response.blob();
        if (blob.size !== length) throw new Error("Incomplete download");
      }
      controller.signal.throwIfAborted();
      if (inFlight.current !== controller) return;

      const objectUrl = URL.createObjectURL(blob);
      // Keep the URL alive after click (and component unmount) so Firefox can consume it.
      window.setTimeout(() => URL.revokeObjectURL(objectUrl), 60_000);
      const link = document.createElement("a");
      link.href = objectUrl;
      link.download = filename;
      link.hidden = true;
      document.body.appendChild(link);
      try { link.click(); } finally { link.remove(); }
      setState({ kind: "success", message: t.catalog.downloadSuccess });
    } catch {
      if (inFlight.current === controller) {
        setState({ kind: "error", message: timedOut ? t.catalog.downloadErrors[504] : failureMessage });
      }
    } finally {
      window.clearTimeout(timer);
      controller.abort();
      if (inFlight.current === controller) inFlight.current = null;
    }
  }

  return <div className={catalog ? "min-w-0" : "mt-5 min-w-0 space-y-2"}>
    {catalog && versions.length > 1 && <select ref={versionPicker} aria-label={t.catalog.versionPickerAria(props.title)}
      onKeyDown={event => {
        if (event.key !== "Escape") return;
        setVersions([]);
        setSelected("");
        setState({ kind: "idle", message: "" });
        downloadButton.current?.focus();
      }} value={selected}
      onChange={event => setSelected(event.target.value)} disabled={state.kind === "loading"}
      className="mb-2 block w-full min-w-0 rounded-sm border border-line bg-surface p-2 text-sm">
      {versions.map(file => <option key={file.id} value={file.id}>{file.filename}</option>)}
    </select>}
    <button ref={downloadButton} type="button" onClick={download} disabled={state.kind === "loading"} aria-busy={state.kind === "loading"}
      aria-label={catalog ? t.catalog.downloadAria(props.title) : t.catalog.downloadFileAria(props.filename)}
      className="w-full cursor-pointer rounded-sm border border-accent bg-accent px-4 py-2 text-sm text-white transition-opacity hover:opacity-90 disabled:cursor-wait disabled:opacity-60 sm:w-auto">
      {state.kind === "loading" ? t.catalog.downloading : catalog ? t.catalog.download : t.catalog.downloadFile}
    </button>
    <p role={state.kind === "error" ? "alert" : "status"} aria-live={state.kind === "error" ? "assertive" : "polite"} aria-atomic="true" className={`${catalog && state.kind === "success" ? "sr-only" : ""} min-w-0 text-sm [overflow-wrap:anywhere] ${state.kind === "error" ? "text-red-800" : "text-muted"}`}>{state.message}</p>
    {!catalog && state.kind === "error" && <p className="text-sm"><Link href="/about#contact" className="archive-link">{t.catalog.downloadContact}</Link></p>}
  </div>;
}
