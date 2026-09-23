import Link from "next/link";

type SeoLandingPageProps = {
  title: string;
  description: string;
  bullets: string[];
  controls: string[];
  outcomes?: string[];
  related?: Array<{ href: string; label: string }>;
};

const defaultRelated = [
  { href: "/zafiyet-tarama", label: "Kurumsal zafiyet tarama" },
  { href: "/kurumsal-risk-analizi", label: "Kurumsal risk analizi" },
  { href: "/active-directory-risk-analizi", label: "Active Directory risk analizi" },
  { href: "/m365-guvenlik-denetimi", label: "Microsoft 365 güvenlik denetimi" },
  { href: "/firewall-audit", label: "Firewall audit" },
];

export function SeoLandingPage({ title, description, bullets, controls, outcomes = [], related = defaultRelated }: SeoLandingPageProps) {
  return (
    <main className="seo-page">
      <section className="seo-hero">
        <div className="seo-hero__inner">
          <Link className="brand" href="/">
            <span className="brand-mark" aria-hidden="true">
              <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth={1.7} viewBox="0 0 24 24">
                <path
                  d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            <span>Afn<span>Risk</span>Scan</span>
          </Link>
          <h1>{title}</h1>
          <p>{description}</p>
          <div className="seo-actions">
            <Link className="primary-button" href="/#contact">Demo Talep Et</Link>
            <Link className="secondary-button" href="/#report-screen">Örnek Raporu Gör</Link>
          </div>
        </div>
      </section>

      <section className="seo-content" data-reveal-stagger>
        <div>
          <h2>Bu sayfada neyi netleştiriyoruz?</h2>
          <ul>
            {bullets.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div>
          <h2>İlgili AfnRiskScan kontrolleri</h2>
          <ul>
            {controls.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      {outcomes.length > 0 && (
        <section className="seo-content seo-wide" data-reveal>
          <div>
            <h2>Beklenen çıktı</h2>
            <ul>
              {outcomes.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className="seo-related" data-reveal>
        <h2>İlgili çözüm sayfaları</h2>
        <div data-reveal-stagger>
          {related.map((item) => (
            <Link key={item.href} href={item.href}>{item.label}</Link>
          ))}
        </div>
      </section>
    </main>
  );
}
