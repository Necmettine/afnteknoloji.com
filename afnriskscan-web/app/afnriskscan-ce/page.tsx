import type { Metadata } from "next";
import Link from "next/link";
import { SeoLandingPage } from "../../components/SeoLandingPage";

export const metadata: Metadata = {
  title: "AfnRiskScan CE | Ücretsiz Community Edition Zafiyet Tarama Aracı",
  description:
    "AfnRiskScan CE; PowerShell 7 ile çalışan, yetkili ağlarda keşif, port tarama, servis/banner kontrolü, 8 Windows güvenlik kontrolü ve HTML/CSV rapor üreten ücretsiz Community Edition sürümüdür.",
  alternates: {
    canonical: "/afnriskscan-ce",
  },
};

export default function AfnRiskScanCePage() {
  return (
    <>
      <SeoLandingPage
        title="AfnRiskScan CE: ücretsiz Community Edition"
        description="AfnRiskScan CE, IT ekiplerinin yetkili oldukları ağlarda hızlı ön değerlendirme yapabilmesi için GitHub üzerinde yayınlanan ücretsiz sürümdür. Pro platformun yerine geçmez; temel keşif, port tarama, Windows kontrolleri ve rapor formatını denemek için tasarlanmıştır."
        bullets={[
          "PowerShell 7 ile çalışır ve Windows ortamlarında hızlı başlangıç sağlar.",
          "Ping sweep ile ağ keşfi, Top 100 / Top 1000 / özel port taraması yapar.",
          "Servis tahmini, banner grab ve yüksek riskli port görünürlüğü sağlar.",
          "SMB1, Print Spooler, WDigest, LM Hash, Guest, TLS 1.0/1.1, LLMNR ve RDP NLA dahil 8 yerel Windows kontrolünü kapsar.",
          "Türkçe ve İngilizce HTML/CSV rapor üretir.",
        ]}
        controls={[
          "Ağ keşfi ve canlı host tespiti",
          "Port ve servis görünürlüğü",
          "Banner tabanlı risk sinyalleri",
          "Yerel Windows güvenlik kontrolleri",
          "HTML ve CSV raporlama",
        ]}
        outcomes={[
          "CE, ilk risk haritasını hızlıca görmek için uygundur.",
          "Active Directory, Microsoft 365, firewall, Veeam, VMware, NAS ve AI yönetici raporu gibi kurumsal derin denetimler Pro kapsamındadır.",
          "Araç yalnızca açık yetki verilen sistemlerde kullanılmalıdır.",
        ]}
        related={[
          { href: "/ornek-rapor", label: "Örnek siber risk raporu" },
          { href: "/zafiyet-tarama", label: "Kurumsal zafiyet tarama" },
          { href: "/siber-risk-raporu", label: "Siber risk raporu" },
          { href: "/#contact", label: "Pro demo talep et" },
        ]}
      />
      <section className="seo-related seo-wide">
        <h2>GitHub üzerinden deneyin</h2>
        <div>
          <Link href="https://github.com/Afn-Teknoloji/AfnRiskScan-CE" target="_blank" rel="noreferrer">
            AfnRiskScan-CE GitHub deposu
          </Link>
        </div>
      </section>
    </>
  );
}
