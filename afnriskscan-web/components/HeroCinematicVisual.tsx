"use client";

import { type CSSProperties } from "react";

type Props = {
  visual: string;
  risks: readonly string[];
  scanLines: readonly string[];
  locale: "tr" | "en";
};

function ShieldIcon({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} fill="none" stroke="currentColor" strokeWidth={1.7} viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const internalRisks = [
  { tag: "MFA eksik", tagEn: "MFA missing", sev: "CRIT" },
  { tag: "WDigest açık", tagEn: "WDigest on", sev: "HIGH" },
  { tag: "Eski admin", tagEn: "Stale admin", sev: "HIGH" },
  { tag: "Geniş paylaşım", tagEn: "Broad share", sev: "HIGH" },
  { tag: "Legacy auth", tagEn: "Legacy auth", sev: "CRIT" },
  { tag: "RDP NLA off", tagEn: "RDP NLA off", sev: "MED" },
  { tag: "SMBv1 açık", tagEn: "SMBv1 open", sev: "CRIT" },
  { tag: "Yedek freshness", tagEn: "Backup freshness", sev: "HIGH" },
  { tag: "TLS 1.0", tagEn: "TLS 1.0", sev: "MED" },
];

export function HeroCinematicVisual({ visual, risks, scanLines, locale }: Props) {
  const isTr = locale === "tr";

  return (
    <div className="product-visual" aria-label="AfnRiskScan product dashboard preview">
      <div className="visual-topbar">
        <span />
        <span />
        <span />
        <strong>{isTr ? "AfnRiskScan / canlı değerlendirme" : "AfnRiskScan / live assessment"}</strong>
      </div>
      <div className="visual-grid">
        <div className={`hero-visual-panel ${visual}`} key={visual}>
          {visual === "map" && (
            <div className="hq-scene" aria-label={isTr ? "AfnRiskScan ile korunan merkez" : "HQ defended by AfnRiskScan"}>
              <span className="hq-attack hq-attack-1">SSL-VPN brute</span>
              <span className="hq-attack hq-attack-2">Phishing</span>
              <span className="hq-attack hq-attack-3">SMB exploit</span>
              <span className="hq-attack hq-attack-4">RDP brute force</span>
              <span className="hq-attack hq-attack-5">Port scan</span>
              <span className="hq-attack hq-attack-6">0-day exploit</span>

              <svg className="hq-rays" viewBox="0 0 400 280" preserveAspectRatio="none" aria-hidden="true">
                <defs>
                  <linearGradient id="hqRayGrad" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#ef4444" stopOpacity="0" />
                    <stop offset="60%" stopColor="#f87171" stopOpacity="0.85" />
                    <stop offset="100%" stopColor="#fb923c" stopOpacity="0.95" />
                  </linearGradient>
                </defs>
                <path d="M 0 30 Q 100 80, 200 140" stroke="url(#hqRayGrad)" />
                <path d="M 0 110 Q 100 130, 200 140" stroke="url(#hqRayGrad)" />
                <path d="M 0 230 Q 100 190, 200 140" stroke="url(#hqRayGrad)" />
                <path d="M 400 40 Q 300 80, 200 140" stroke="url(#hqRayGrad)" />
                <path d="M 400 170 Q 300 160, 200 140" stroke="url(#hqRayGrad)" />
                <path d="M 400 250 Q 300 200, 200 140" stroke="url(#hqRayGrad)" />
              </svg>

              <div className="hq-shield-zone">
                <div className="hq-radar">
                  <div className="hq-radar__sweep" />
                  <div className="hq-radar__ring" />
                  <div className="hq-radar__ring hq-radar__ring--2" />
                </div>

                <svg className="hq-building" viewBox="0 0 80 80" aria-hidden="true">
                  <rect x="14" y="8" width="52" height="6" rx="1" fill="rgba(56,189,248,0.2)" stroke="rgba(56,189,248,0.7)" />
                  <rect x="10" y="14" width="60" height="58" rx="2" fill="rgba(13,30,48,0.95)" stroke="rgba(56,189,248,0.75)" />
                  {[0, 1, 2, 3].map((row) => (
                    <g key={row}>
                      {[0, 1, 2, 3].map((col) => {
                        const x = 16 + col * 12;
                        const y = 20 + row * 13;
                        const delay = (row * 4 + col) * 0.18;
                        return (
                          <rect
                            key={col}
                            className="hq-window"
                            x={x}
                            y={y}
                            width="8"
                            height="8"
                            rx="0.5"
                            style={{ animationDelay: `${delay}s` } as CSSProperties}
                          />
                        );
                      })}
                    </g>
                  ))}
                  <rect x="36" y="63" width="8" height="9" rx="0.5" fill="rgba(56,189,248,0.3)" stroke="rgba(56,189,248,0.7)" />
                </svg>

                <div className="hq-shield-badge">
                  <ShieldIcon size={14} />
                  <span>AfnRiskScan</span>
                </div>
              </div>

              <div className="hq-alert">
                <span className="hq-alert__dot" />
                <div>
                  <b>{isTr ? "6 saldırı vektörü engellendi" : "6 attack vectors blocked"}</b>
                  <em>{isTr ? "IT'ye gerçek zamanlı bildirildi" : "Real-time alert to IT"}</em>
                </div>
              </div>
            </div>
          )}

          {visual === "audit" && (
            <div className="internal-scene" aria-label={isTr ? "AfnRiskScan iç risk tespiti" : "Internal risks detected by AfnRiskScan"}>
              <div className="internal-scanner" />
              <div className="internal-grid">
                {internalRisks.map((r, i) => (
                  <div
                    key={r.tag}
                    className={`internal-cell sev-${r.sev.toLowerCase()}`}
                    style={{ animationDelay: `${0.25 + i * 0.35}s` } as CSSProperties}
                  >
                    <b>{r.sev}</b>
                    <span>{isTr ? r.tag : r.tagEn}</span>
                  </div>
                ))}
              </div>
              <div className="internal-counter">
                <strong>9</strong>
                <em>{isTr ? "iç risk · IT'ye gönderildi" : "internal risks · sent to IT"}</em>
              </div>
            </div>
          )}

          {visual === "ai" && (
            <div className="ai-visual ai-flow">
              <div className="ai-node">
                <b>Evidence Bundle</b>
                <span>findings + audit logs + profile</span>
              </div>
              <div className="ai-flow-arrow">
                <span />
                <span />
                <span />
              </div>
              <div className="ai-node ai-node--brain">
                <b>Strict JSON</b>
                <span>topRisks + actions + timeline</span>
              </div>
              <div className="ai-flow-arrow">
                <span />
                <span />
                <span />
              </div>
              <div className="ai-node">
                <b>Fix Plan</b>
                <span>command / click-path / verify</span>
              </div>
            </div>
          )}

          {visual === "report" && (
            <div className="report-visual report-anim">
              <div className="score-ring score-ring--anim">
                <svg viewBox="0 0 100 100" aria-hidden="true">
                  <circle className="score-track" cx="50" cy="50" r="42" />
                  <circle className="score-fill" cx="50" cy="50" r="42" />
                </svg>
                <strong>51</strong>
                <span>/100</span>
              </div>
              <div className="report-bars">
                <p>
                  <b>12</b>
                  <span>critical</span>
                  <i className="bar" style={{ "--bar": "86%" } as CSSProperties} />
                </p>
                <p>
                  <b>33</b>
                  <span>high</span>
                  <i className="bar" style={{ "--bar": "62%" } as CSSProperties} />
                </p>
                <p>
                  <b>52</b>
                  <span>medium</span>
                  <i className="bar" style={{ "--bar": "44%" } as CSSProperties} />
                </p>
              </div>
              <em>Executive summary + attack timeline</em>
            </div>
          )}
        </div>

        <div className="risk-panel">
          <span>Risk queue</span>
          {risks.map((risk, index) => (
            <div key={risk} className="risk-row">
              <b>{index < 2 ? "CRIT" : "HIGH"}</b>
              <em>{risk}</em>
            </div>
          ))}
        </div>
      </div>

      <div className="scan-console">
        {scanLines.map((line) => (
          <p key={line}>{line}</p>
        ))}
      </div>
    </div>
  );
}
