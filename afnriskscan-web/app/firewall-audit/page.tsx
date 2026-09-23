import type { Metadata } from "next";
import { SeoLandingPage } from "../../components/SeoLandingPage";

export const metadata: Metadata = {
  title: "Firewall Audit ve Yönetim Yüzeyi Denetimi | AfnRiskScan",
  description: "FortiGate, Palo Alto, MikroTik ve generic firewall yönetim yüzeyi, SSL-VPN, firmware/CVE ve trusted source kontrollerini raporlayın.",
};

export default function Page() {
  return (
    <SeoLandingPage
      title="Firewall yönetim yüzeyini ve policy riskini kanıtla raporlayın"
      description="AfnRiskScan; FortiGate, Palo Alto, MikroTik ve generic firewall denetimleriyle dışa açık yönetim yüzeyi, SSL-VPN, firmware ve trusted host risklerini görünür kılar."
      bullets={["Firewall admin exposure", "Trusted host/source restriction", "SSL-VPN posture", "AI destekli çözüm ve doğrulama adımları"]}
      controls={["FortiGate firmware/CVE", "Riskli policy/rule kalıpları", "Telnet management exposure", "SNMP community riski"]}
    />
  );
}
