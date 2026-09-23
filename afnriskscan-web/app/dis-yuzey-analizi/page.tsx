import type { Metadata } from "next";
import { SeoLandingPage } from "../../components/SeoLandingPage";

export const metadata: Metadata = {
  title: "Dış Yüzey Analizi ve External Attack Surface | AfnRiskScan",
  description: "DNS, subdomain, TLS, mail posture, web headers ve internete açık servisleri AfnRiskScan ile kanıt odaklı raporlayın.",
};

export default function Page() {
  return (
    <SeoLandingPage
      title="Dış yüzey analiziyle internete açık riskleri görün"
      description="AfnRiskScan, kurumun internetten görünen servislerini DNS, subdomain, TLS, mail güvenliği, web header ve external port sinyalleriyle analiz eder."
      bullets={["İnternete açık yönetim yüzeylerini görünür kılma", "DNS, mail ve web posture kontrollerini tek raporda toplama", "Dış yüzey bulgularını iç ağ riskiyle ilişkilendirme"]}
      controls={["External port exposure", "Subdomain discovery", "SPF / DKIM / DMARC", "TLS 1.0/1.1 ve sertifika kontrolleri"]}
      outcomes={["Yöneticiye uygun dış yüzey özeti", "Teknik ekip için servis/port/kanıt listesi", "Öncelikli kapatma planı ve doğrulama adımları"]}
    />
  );
}
