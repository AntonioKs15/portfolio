"use client";
import { bandTech, links, skills, ui } from "@/content/portfolio";
import { CopyEmail } from "./CopyEmail";
import { Cursor } from "./Cursor";
import { DotField } from "./DotField";
import { HandNote } from "./HandNote";
import { Arrow, Cross } from "./Icons";
import { LangProvider, useLang } from "./Lang";
import { Nav } from "./Nav";
import { Portrait } from "./Portrait";
import { Projects } from "./Projects";
import { Reveal } from "./Reveal";
import { SmoothScroll } from "./SmoothScroll";
import { Timeline } from "./Timeline";

function Hero() {
  const { t } = useLang();
  return (
    <section className="hero" id="topo" data-hero>
      <div className="sun" aria-hidden="true" />
      <Cross className="c1" /><Cross className="c2" /><Cross className="c3" />
      <Portrait label={t(ui.portrait)} />
      <div className="hero-text">
        <h1>Antonio<br />Freitas</h1>
        <p className="hero-role">{t(ui.role)}</p>
        <p className="hero-lead">{t(ui.heroBefore)}<HandNote word={t(ui.heroWord)} note={t(ui.heroNote)} />{t(ui.heroAfter)}</p>
        <a className="btn btn-red" href="#projetos">{t(ui.heroCta)}<Arrow dir="down" /></a>
      </div>
    </section>
  );
}

function Band() {
  const { t } = useLang();
  return (
    <section className="band" aria-label={t(ui.bandLabel)}>
      <DotField shape="band" />
      <ul>{bandTech.map((s) => <li key={s}>{s}</li>)}</ul>
    </section>
  );
}

function About() {
  const { t } = useLang();
  return (
    <section id="sobre" className="about">
      <Reveal className="about-text">
        <p className="num">01</p>
        <h2>{t(ui.aboutTitle)}</h2>
        {ui.about.map((p) => <p key={p.pt}>{t(p)}</p>)}
        <p>{t(ui.languages)}</p>
      </Reveal>
      <Reveal className="skills">
        <h3>{t(ui.skillsTitle)}</h3>
        <dl>
          {skills.map((s) => <div key={s.name.pt}><dt>{t(s.name)}</dt><dd>{t(s.items)}</dd></div>)}
        </dl>
      </Reveal>
    </section>
  );
}

function Contact() {
  const { t, lang } = useLang();
  return (
    <section id="contato" className="contact">
      <DotField shape="tide" />
      <Reveal className="contact-text">
        <h2>{ui.contactTitle[lang].map((l) => <span key={l}>{l} </span>)}</h2>
        <p>{t(ui.contactLead)}</p>
        <a className="mail link" href={`mailto:${links.email}`}>{links.email}</a>
        <div className="contact-actions">
          <CopyEmail />
          <a className="link" href={links.linkedin} target="_blank" rel="noreferrer">LinkedIn<Arrow dir="out" /></a>
          <a className="link" href={links.github} target="_blank" rel="noreferrer">GitHub<Arrow dir="out" /></a>
        </div>
      </Reveal>
      <p className="coords">3.1190° S<br />60.0217° W</p>
    </section>
  );
}

function Shell() {
  const { t } = useLang();
  return (
    <>
      <a className="skip" href="#conteudo">{t(ui.skip)}</a>
      <SmoothScroll />
      <Cursor />
      <Nav />
      <main id="conteudo" tabIndex={-1}>
        <Hero />
        <Band />
        <About />
        <Projects />
        <Timeline />
        <Contact />
      </main>
      <footer><span>© 2026 Antonio Freitas</span><span>Manaus, Brasil</span></footer>
    </>
  );
}

export function Page() {
  return <LangProvider><Shell /></LangProvider>;
}
