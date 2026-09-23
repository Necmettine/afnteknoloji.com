"use client";

import { useState } from "react";

type Props = {
  severity: "CRIT" | "HIGH";
  title: string;
  remediation: string;
  verify: string;
};

export function ProofFindingCard({ severity, title, remediation, verify }: Props) {
  const [open, setOpen] = useState(false);

  return (
    <article className={`proof-card${open ? " is-open" : ""}`}>
      <button
        type="button"
        className="proof-card__head"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        <span className={`proof-card__sev proof-card__sev--${severity === "CRIT" ? "crit" : "high"}`}>{severity}</span>
        <span className="proof-card__title">{title}</span>
        <span className="proof-card__chev" aria-hidden="true">
          ▾
        </span>
      </button>
      <div className="proof-card__body" hidden={!open}>
        <code>{remediation}</code>
        <span>{verify}</span>
      </div>
    </article>
  );
}
