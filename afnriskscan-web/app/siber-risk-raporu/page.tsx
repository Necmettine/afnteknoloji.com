import type { Metadata } from "next";
import { SeoLandingPage } from "../../components/SeoLandingPage";

export const metadata: Metadata = {
  title: "Siber Risk Raporu ve Yönetici Sunumu | AfnRiskScan",
  description: "HTML sunum raporu, güvenlik skoru, kritik bulgular, attack timeline ve teknik kanıt defteriyle siber risk raporu hazırlayın.",
};

export default function Page() {
  return (
    <SeoLandingPage
      title="Siber risk raporunu yönetici ve teknik ekip için tekleştirin"
      description="AfnRiskScan, tarama bulgularını HTML sunum raporu, PDF, CSV/Excel ve teknik kanıt defteri olarak üretir; yönetici kararı ile teknik kapatma planını aynı zeminde toplar."
      bullets={["Genel güvenlik skoru", "Kritik/yüksek/orta risk dağılımı", "Attack timeline ve ilk öncelikli aksiyonlar"]}
      controls={["HTML sunum raporu", "Teknik rapor", "PDF export", "CSV/Excel export", "Trend analizi"]}
      outcomes={["Yönetim sunumu", "Teknik kanıt dosyası", "Kapatma planı ve takip listesi"]}
    />
  );
}
