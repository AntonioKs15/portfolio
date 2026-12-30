"use client";
import { useState } from "react";

/** Palavra que, no hover, foco ou toque, ganha uma anotação manuscrita. */
export function HandNote({ word, note }: { word: string; note: string }) {
  const [on, setOn] = useState(false);
  return (
    <span className="hand" data-on={on || undefined}>
      <button
        type="button"
        aria-describedby="hand-note"
        onPointerEnter={(e) => e.pointerType !== "touch" && setOn(true)}
        onPointerLeave={(e) => e.pointerType !== "touch" && setOn(false)}
        onFocus={(e) => e.currentTarget.matches(":focus-visible") && setOn(true)}
        onBlur={() => setOn(false)}
        onClick={() => setOn((v) => (matchMedia("(hover: none)").matches ? !v : true))}
      >
        {word}
      </button>
      <span className="hand-note" id="hand-note">{note}</span>
      <svg viewBox="0 0 150 22" aria-hidden="true">
        <path pathLength="1" d="M3 13C38 5 92 4 146 7 104 8 62 12 34 19" />
      </svg>
    </span>
  );
}
