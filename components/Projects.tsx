"use client";
import { useState } from "react";
import { featured, more, ui, type Project } from "@/content/portfolio";
import { Arrow } from "./Icons";
import { useLang } from "./Lang";
import { ProjectCover } from "./ProjectCover";
import { Reveal } from "./Reveal";

function Details({ project, open }: { project: Project; open: boolean }) {
  const { t } = useLang();
  return (
    <div className="details" id={`d-${project.id}`} data-open={open || undefined} inert={!open}>
      <div>
        <ul>{project.points.map((p) => <li key={p.pt}>{t(p)}</li>)}</ul>
        <p className="stack">{project.stack.join(", ")}</p>
        {project.links && (
          <p className="details-links">
            {project.links.map((l) => (
              <a key={l.href} className="link" href={l.href} target="_blank" rel="noreferrer">{t(l.label)}<Arrow dir="out" /></a>
            ))}
          </p>
        )}
      </div>
    </div>
  );
}

function Card({ project, index }: { project: Project; index: number }) {
  const { t } = useLang();
  const [open, setOpen] = useState(false);
  const [hover, setHover] = useState(false);
  return (
    <article className="card">
      <button
        type="button"
        className="card-head"
        aria-expanded={open}
        aria-controls={`d-${project.id}`}
        onClick={() => setOpen(!open)}
        onPointerEnter={(e) => e.pointerType !== "touch" && setHover(true)}
        onPointerLeave={() => setHover(false)}
        onFocus={(e) => e.currentTarget.matches(":focus-visible") && setHover(true)}
        onBlur={() => setHover(false)}
      >
        <ProjectCover art={project.art!} active={hover || open} />
        <span className="card-meta"><span>{String(index + 1).padStart(3, "0")}</span>{project.status && <span className="status">{t(project.status)}</span>}</span>
        <span className="card-name">{project.name}</span>
        <span className="card-sum">{t(project.summary)}</span>
        <span className="card-ctx">{t(project.context)}</span>
        <span className="card-more"><span className="line">{t(open ? ui.close : ui.open)}</span></span>
        <span className="round"><Arrow dir={open ? "down" : "right"} /></span>
      </button>
      <Details project={project} open={open} />
    </article>
  );
}

function Row({ project }: { project: Project }) {
  const { t } = useLang();
  const [open, setOpen] = useState(false);
  return (
    <li>
      <button type="button" className="row" aria-expanded={open} aria-controls={`d-${project.id}`} onClick={() => setOpen(!open)}>
        <strong>{project.name}</strong>
        <span>{t(project.summary)}</span>
        <span>{t(project.context)}</span>
        <Arrow dir={open ? "down" : "right"} />
      </button>
      <Details project={project} open={open} />
    </li>
  );
}

export function Projects() {
  const { t } = useLang();
  return (
    <section id="projetos" className="split">
      <div className="split-side">
        <p className="num">02</p>
        <h2>{t(ui.projectsTitle)}</h2>
        <p>{t(ui.projectsLead)}</p>
      </div>
      <div>
        <div className="cards">
          {featured.map((p, i) => <Reveal key={p.id}><Card project={p} index={i} /></Reveal>)}
        </div>
        <h3 className="more-title">{t(ui.moreTitle)}</h3>
        <ul className="rows">{more.map((p) => <Row key={p.id} project={p} />)}</ul>
      </div>
    </section>
  );
}
