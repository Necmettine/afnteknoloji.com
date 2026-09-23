import type { Metadata } from "next";
import { SeoLandingPage } from "../../components/SeoLandingPage";

export const metadata: Metadata = {
  title: "İç Ağ Tarama ve Kurumsal Ağ Keşfi | AfnRiskScan",
  description: "ICMP, TCP fallback, AD seed merge, servis sınıflandırma ve pasif güvenlik kontrolleriyle iç ağ risklerini görün.",
};

export default function Page() {
  return (
    <SeoLandingPage
      title="İç ağ tarama sonuçlarını risk kararına dönüştürün"
      description="AfnRiskScan iç ağdaki varlıkları keşfeder, servisleri ve cihaz ailelerini sınıflandırır, pasif güvenlik kontrolleriyle teknik bulguları kanıtlı risklere çevirir."
      bullets={["IP/CIDR ve AD seed ile varlık keşfi", "Servis, port ve cihaz ailesi sınıflandırması", "Pasif kontrollerle sömürü denemeden risk sinyali toplama"]}
      controls={["SMBv1", "RDP NLA", "Anonymous FTP", "Database exposure", "Container exposure"]}
      outcomes={["Cihaz ve servis envanteri", "Bulgu bazlı kanıt", "HTML/PDF/CSV rapor çıktısı"]}
    />
  );
}
