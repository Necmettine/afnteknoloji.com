import type { Metadata } from "next";
import { SeoLandingPage } from "../../components/SeoLandingPage";

export const metadata: Metadata = {
  title: "Veeam ve Yedekleme Güvenliği Denetimi | AfnRiskScan",
  description: "Veeam encryption, immutability, offsite copy, failed jobs ve backup freshness kontrollerini siber risk raporuna bağlayın.",
};

export default function Page() {
  return (
    <SeoLandingPage
      title="Yedekleme güvenliği riskini rapora bağlayın"
      description="AfnRiskScan, Veeam ve yedekleme katmanındaki encryption, immutability, offsite copy, failed jobs ve backup freshness sinyallerini kurum risk raporuna dahil eder."
      bullets={["Yedeklerin güncelliği ve başarısız job görünürlüğü", "Immutability ve offsite copy riskleri", "Backup admin ve kurtarma hazırlığı bağlamı"]}
      controls={["Veeam encryption", "Veeam immutability", "Offsite backup copy", "Failed backup jobs", "Backup freshness"]}
      outcomes={["Yedekleme duruşu özeti", "Ransomware dayanıklılığı için öncelikli aksiyonlar", "Yönetici raporuna dahil edilen kanıtlar"]}
    />
  );
}
