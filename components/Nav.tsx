"use client";
import { useEffect, useState } from "react";
import { ui } from "@/content/portfolio";
import { useLang } from "./Lang";

const ITEMS = ["sobre", "projetos", "trajetoria", "contato"] as const;

export function Nav() {
  const { lang, setLang, t } = useLang();
  const [dark, setDark] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => setDark(document.documentElement.dataset.theme === "dark"), []);
  useEffect(() => {
    if (!open) return;
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    addEventListener("keydown", esc);
    return () => removeEventListener("keydown", esc);
  }, [open]);

  const toggleTheme = () => {
    const next = dark ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    localStorage.setItem("theme", next);
    setDark(!dark);
  };

  return (
    <header className="nav">
      <a className="nav-name" href="#topo">Antonio Freitas</a>
      <p className="nav-role">{t(ui.role)}<br />Manaus, Brasil</p>
      <nav id="menu" aria-label={t(ui.navLabel)} data-open={open || undefined}>
        {ITEMS.map((id) => (
          <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{t(ui.nav[id])}</a>
        ))}
      </nav>
      <div className="nav-tools">
        <button type="button" onClick={() => setLang(lang === "pt" ? "en" : "pt")} aria-label={t(ui.toLang)}>
          <span data-current={lang === "pt" || undefined}>PT</span>
          <span data-current={lang === "en" || undefined}>EN</span>
        </button>
        <button type="button" className="nav-theme" onClick={toggleTheme} aria-label={t(dark ? ui.toLight : ui.toDark)}><i /></button>
        <button type="button" className="nav-menu" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>{t(ui.menu)}</button>
      </div>
    </header>
  );
}
