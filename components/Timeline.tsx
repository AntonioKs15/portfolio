"use client";
import { useState, type PointerEvent } from "react";
import { timeline, ui } from "@/content/portfolio";
import { useLang } from "./Lang";

const START = 2017;
const END = 2027;
const PER_YEAR = 8;
const TICKS = Array.from({ length: (END - START) * PER_YEAR + 1 }, (_, i) => START + i / PER_YEAR);
const YEARS = Array.from({ length: END - START }, (_, i) => START + i);

/** Guarda de que lado o mouse entrou ou saiu, para o preenchimento vir de lá. */
const side = (e: PointerEvent<HTMLElement>) => {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--from", e.clientY < r.top + r.height / 2 ? "0%" : "100%");
};

export function Timeline() {
  const { t } = useLang();
  const [active, setActive] = useState(0);
  const { from, to } = timeline[active];
  return (
    <section id="trajetoria" className="split">
      <div className="split-side">
        <p className="num">03</p>
        <h2>{t(ui.timelineTitle)}</h2>
        <p>{t(ui.timelineLead)}</p>
      </div>
      <div>
        <div className="ruler" aria-hidden="true">
          <div className="ticks">
            {TICKS.map((y, i) => (
              <i key={y} data-year={i % PER_YEAR === 0 || undefined} data-on={(y >= from - 0.03 && y <= to + 0.03) || undefined} />
            ))}
          </div>
          <div className="years">{YEARS.map((y) => <span key={y}>{y}</span>)}</div>
        </div>
        <ol className="rows">
          {timeline.map((item, i) => (
            <li key={item.title.pt}>
              <button
                type="button"
                className="row row-time"
                aria-pressed={i === active}
                onPointerEnter={(e) => { side(e); setActive(i); }}
                onPointerLeave={side}
                onFocus={() => setActive(i)}
                onClick={() => setActive(i)}
              >
                <span>{t(item.period)}</span>
                <span><strong>{t(item.title)}</strong>{item.note && <small>{t(item.note)}</small>}</span>
                <span>{item.place}</span>
              </button>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
