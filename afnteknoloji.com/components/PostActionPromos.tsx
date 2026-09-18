/**
 * İşlem sonrası (abonelik iptali, teklif yanıtı vb.) gösterilen ürün tanıtım kartları.
 * Bağımsız çalışır; sayfadan başlık/alt başlık ve compact (dar alan) modu alır.
 */

const PROMOS = [
  {
    name: "AFN RiskScan",
    desc: "Kurumsal ağınızı ve sunucularınızı güvenlik açıklarına karşı tarar, yönetici özetli raporlar üretir.",
    href: "https://risktarama.com",
    emoji: "🛡️",
  },
  {
    name: "ShamashAI",
    desc: "Yapay zekâ destekli siber güvenlik izleme platformu — log analizi, tehdit tespiti ve uyarılar tek panelde.",
    href: "https://shamashai.com.tr",
    emoji: "🤖",
  },
];

export default function PostActionPromos({
  title,
  subtitle,
  compact = false,
}: {
  title: string;
  subtitle?: string;
  compact?: boolean;
}) {
  return (
    <div
      style={{
        marginTop: compact ? 20 : 32,
        paddingTop: compact ? 16 : 24,
        borderTop: "1px solid #e2e8f0",
        textAlign: "left",
      }}
    >
      <div style={{ fontSize: compact ? 14 : 16, fontWeight: 800, color: "#0f172a", marginBottom: 4 }}>
        {title}
      </div>
      {subtitle && (
        <div style={{ fontSize: compact ? 12 : 13, color: "#64748b", marginBottom: 14, lineHeight: 1.5 }}>
          {subtitle}
        </div>
      )}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: compact ? "1fr" : "repeat(auto-fit, minmax(220px, 1fr))",
          gap: 10,
        }}
      >
        {PROMOS.map((p) => (
          <a
            key={p.name}
            href={p.href}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "flex",
              gap: 10,
              alignItems: "flex-start",
              padding: compact ? "10px 12px" : "14px 16px",
              border: "1px solid #e2e8f0",
              borderRadius: 12,
              textDecoration: "none",
              background: "#f8fafc",
            }}
          >
            <span style={{ fontSize: compact ? 18 : 22, lineHeight: 1 }}>{p.emoji}</span>
            <span>
              <span style={{ display: "block", fontSize: compact ? 13 : 14, fontWeight: 700, color: "#0f172a" }}>
                {p.name} →
              </span>
              <span style={{ display: "block", fontSize: compact ? 11.5 : 12.5, color: "#64748b", lineHeight: 1.45 }}>
                {p.desc}
              </span>
            </span>
          </a>
        ))}
      </div>
    </div>
  );
}
