import type { Metadata } from "next";
import { SeoLandingPage } from "../../components/SeoLandingPage";

export const metadata: Metadata = {
  title: "Kurumsal Siber Risk Analizi | AfnRiskScan",
  description: "Teknik bulguları iş etkisi, saldırı senaryosu, öncelik ve doğrulanabilir aksiyon planına dönüştüren kurumsal siber risk analizi.",
};

export default function Page() {
  return (
    <SeoLandingPage
      title="Teknik bulguyu yönetilebilir siber risk kararına çevirin"
      description="AfnRiskScan; iç ağ, dış yüzey, kimlikli audit, evidence bundle ve AI analizini birleştirerek yönetici özeti, attack timeline ve öncelikli aksiyon listesi üretir."
      bullets={["Genel güvenlik skoru", "Attack timeline ve business impact", "Varlık bazlı kanıt defteri", "Coverage gap ve missingEvidence görünürlüğü"]}
      controls={["Privileged identity ve MFA riskleri", "Geniş paylaşım ve veri riski", "Firewall/VPN exposure", "Yedekleme ve kurtarma duruşu"]}
    />
  );
}
