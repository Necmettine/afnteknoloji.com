import type { Metadata } from "next";
import { SeoLandingPage } from "../../components/SeoLandingPage";

export const metadata: Metadata = {
  title: "Microsoft 365 Güvenlik Denetimi | AfnRiskScan",
  description: "Microsoft 365 MFA, Conditional Access, legacy authentication, global admin ve mailbox audit kontrollerini risk raporuna bağlayın.",
};

export default function Page() {
  return (
    <SeoLandingPage
      title="Microsoft 365 güvenlik duruşunu kurum riskiyle birlikte görün"
      description="AfnRiskScan, M365 denetim sinyallerini iç ağ ve dış yüzey bulgularıyla aynı raporda birleştirerek kimlik ve bulut riskini önceliklendirir."
      bullets={["MFA enforcement ve legacy auth görünürlüğü", "Conditional Access ve global admin kontrolü", "Mailbox audit ve guest/sharing posture", "AI destekli önceliklendirme"]}
      controls={["Secure Score görünürlüğü", "Risk-based sign-in policy", "Legacy authentication", "Global admin sayısı"]}
    />
  );
}
