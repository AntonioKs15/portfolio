import type { Metadata, Viewport } from "next";
import { Archivo, Reenie_Beanie } from "next/font/google";
import type { ReactNode } from "react";
import "./globals.css";

const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-main" });
const hand = Reenie_Beanie({ subsets: ["latin"], weight: "400", variable: "--font-hand" });

const title = "Antonio Freitas | Desenvolvimento de software";
const description =
  "Portfólio de Antonio Freitas, desenvolvedor de software em Manaus. Desenvolve, testa e implanta sistemas web com TypeScript, React, NestJS e PostgreSQL.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: "website", locale: "pt_BR" },
};
export const viewport: Viewport = { themeColor: "#E4E1DB" };

// Antes da primeira pintura: aplica o tema salvo e avisa o CSS que há JavaScript.
const boot = `(function(d){d.classList.add("js");var t;try{t=localStorage.getItem("theme")}catch(e){}d.dataset.theme=t==="dark"?"dark":"light"})(document.documentElement)`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR" className={`${archivo.variable} ${hand.variable}`} suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: boot }} /></head>
      <body>{children}</body>
    </html>
  );
}
