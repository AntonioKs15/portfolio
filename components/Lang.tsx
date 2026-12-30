"use client";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { Lang, Text } from "@/content/portfolio";

const Ctx = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: "pt", setLang: () => {} });

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, set] = useState<Lang>("pt");
  useEffect(() => {
    if (localStorage.getItem("lang") === "en") set("en");
  }, []);
  useEffect(() => {
    document.documentElement.lang = lang === "pt" ? "pt-BR" : "en";
  }, [lang]);
  const setLang = (l: Lang) => {
    localStorage.setItem("lang", l);
    set(l);
  };
  return <Ctx.Provider value={{ lang, setLang }}>{children}</Ctx.Provider>;
}

export function useLang() {
  const { lang, setLang } = useContext(Ctx);
  return { lang, setLang, t: (text: Text) => text[lang] };
}
