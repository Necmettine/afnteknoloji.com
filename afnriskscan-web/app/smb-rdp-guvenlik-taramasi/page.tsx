import type { Metadata } from "next";
import { SeoLandingPage } from "../../components/SeoLandingPage";

export const metadata: Metadata = {
  title: "SMB ve RDP Güvenlik Taraması | AfnRiskScan",
  description: "SMBv1, SMB null session, MS17-010 sinyali, RDP NLA ve credential exposure kontrollerini kurumsal risk raporuna taşıyın.",
};

export default function Page() {
  return (
    <SeoLandingPage
      title="SMB ve RDP risklerini saldırı zinciri içinde değerlendirin"
      description="AfnRiskScan, SMB ve RDP servislerini sadece açık port olarak değil; credential exposure, lateral movement ve bilinen risk sinyalleriyle birlikte raporlar."
      bullets={["SMBv1 ve null session kontrolleri", "RDP NLA ve brute force riski", "MS17-010 sinyali ve credential attack surface"]}
      controls={["SMBv1", "SMB null session", "MS17-010 signal", "RDP NLA check", "Credential Attack Surface"]}
      outcomes={["Öncelikli kapatma adımları", "Servis/host bazlı kanıt", "AI destekli iş etkisi açıklaması"]}
    />
  );
}
