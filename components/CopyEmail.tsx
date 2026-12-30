"use client";
import { useEffect, useRef, useState } from "react";
import { links, ui } from "@/content/portfolio";
import { useLang } from "./Lang";

export function CopyEmail() {
  const { t } = useLang();
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(links.email);
    } catch {
      location.href = `mailto:${links.email}`; // sem permissão de copiar: abre o e-mail
      return;
    }
    setCopied(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 2400);
  };

  return (
    <button type="button" className="btn btn-ink copy" data-on={copied || undefined} onClick={copy}>
      <span className="copy-text">
        <span aria-hidden={copied}>{t(ui.copy)}</span>
        <span aria-hidden={!copied}>{t(ui.copied)}</span>
      </span>
      <svg viewBox="0 0 18 18" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
        <path className="copy-sheet" d="M6 6V2.500h9.500V12H12M2.500 6H12v9.500H2.500z" />
        <path className="copy-check" pathLength="1" d="M3 9.500 7.500 14 15.500 4.500" />
      </svg>
      <span className="sr" role="status">{copied ? t(ui.copied) : ""}</span>
    </button>
  );
}
