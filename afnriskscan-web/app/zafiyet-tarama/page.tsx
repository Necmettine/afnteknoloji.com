import type { Metadata } from "next";
import { SeoLandingPage } from "../../components/SeoLandingPage";

export const metadata: Metadata = {
  title: "Kurumsal Zafiyet Tarama | AfnRiskScan",
  description: "AfnRiskScan ile iç ağ, dış yüzey, kimlikli audit, pasif güvenlik kontrolleri ve AI destekli zafiyet raporlamasını tek akışta yönetin.",
};

export default function Page() {
  return (
    <SeoLandingPage
      title="Kurumsal zafiyet tarama yalnızca açık port listesi değildir"
      description="AfnRiskScan, kurum ağındaki varlıkları keşfeder, servisleri sınıflandırır, kimlikli audit ve pasif kontrollerle kanıt toplar, ardından AI destekli raporla öncelikli aksiyon üretir."
      bullets={["İç ağ keşfi ve dış yüzey görünürlüğü", "68+ güvenlik kontrol ailesi", "HTML/PDF/CSV raporlama", "Yetkili kapsam ve kanıt odaklı çalışma"]}
      controls={["SMBv1, RDP NLA, TLS ve DNS kontrolleri", "Firewall yönetim yüzeyi ve policy posture", "M365 MFA / Conditional Access", "Backup freshness ve immutability"]}
    />
  );
}
