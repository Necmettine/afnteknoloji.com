import type { Metadata } from "next";
import { SeoLandingPage } from "../../components/SeoLandingPage";

export const metadata: Metadata = {
  title: "Active Directory Risk Analizi | AfnRiskScan",
  description: "Kerberoasting, AS-REP roasting, delegation, stale admin, KRBTGT ve LDAP risklerini kanıt odaklı analiz edin.",
};

export default function Page() {
  return (
    <SeoLandingPage
      title="Active Directory risklerini saldırı zinciri içinde görün"
      description="AfnRiskScan, AD sinyallerini endpoint, firewall, M365 ve dış yüzey bulgularıyla ilişkilendirerek ayrıcalıklı kimlik risklerini anlaşılır hale getirir."
      bullets={["Domain admin ve nested group görünürlüğü", "Kerberoasting / AS-REP sinyalleri", "Delegation ve stale account kontrolleri", "Yönetici raporuna uygun risk dili"]}
      controls={["KRBTGT yaş kontrolü", "Anonymous LDAP bind", "GPP cpassword tespiti", "Account lockout ve parola politikası"]}
    />
  );
}
