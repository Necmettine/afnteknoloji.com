type Step = { n: string; title: string };

const steps: Step[] = [
  { n: "01", title: "Discovery" },
  { n: "02", title: "Auth Audit" },
  { n: "03", title: "Passive" },
  { n: "04", title: "Evidence" },
  { n: "05", title: "AI" },
  { n: "06", title: "Report" },
];

export function ArchitectureFlow({ locale }: { locale: "tr" | "en" }) {
  const labels =
    locale === "tr"
      ? ["Keşif", "Kimlikli audit", "Pasif kontrol", "Kanıt paketi", "AI analizi", "Yönetici raporu"]
      : ["Discovery", "Authenticated audit", "Passive checks", "Evidence bundle", "AI analysis", "Executive report"];

  const w = 720;
  const h = 120;
  const gap = w / (steps.length + 1);

  return (
    <div className="arch-flow" aria-hidden="false">
      <svg viewBox={`0 0 ${w} ${h}`} role="img" aria-label={locale === "tr" ? "Mimari akış diyagramı" : "Architecture flow diagram"}>
        <defs>
          <linearGradient id="archNode" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="rgba(56,189,248,0.2)" />
            <stop offset="100%" stopColor="rgba(14,22,32,0.95)" />
          </linearGradient>
        </defs>
        {steps.map((step, i) => {
          const x = gap * (i + 1);
          const y = 52;
          const nextX = gap * (i + 2);
          return (
            <g key={step.n}>
              {i < steps.length - 1 ? (
                <path className="arch-flow__line" d={`M ${x + 36} ${y} L ${nextX - 36} ${y}`} />
              ) : null}
              <rect x={x - 34} y={y - 28} width="68" height="56" rx="6" fill="url(#archNode)" stroke="rgba(56,189,248,0.35)" />
              <text className="arch-flow__label" x={x} y={y - 8} textAnchor="middle">
                {step.n}
              </text>
              <text className="arch-flow__title" x={x} y={y + 12} textAnchor="middle">
                {step.title}
              </text>
              <text className="arch-flow__label" x={x} y={y + 38} textAnchor="middle" fontSize="9">
                {labels[i]}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
