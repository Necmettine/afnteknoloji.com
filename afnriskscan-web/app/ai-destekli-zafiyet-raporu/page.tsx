import type { Metadata } from "next";
import { SeoLandingPage } from "../../components/SeoLandingPage";

export const metadata: Metadata = {
  title: "AI Destekli Zafiyet Raporu | AfnRiskScan",
  description: "Evidence bundle, strict JSON schema, attack timeline, business impact ve priorityActions ile AI destekli siber risk raporu üretin.",
};

export default function Page() {
  return (
    <SeoLandingPage
      title="AI destekli zafiyet raporu: özet değil, aksiyon planı"
      description="AfnRiskScan bulguları, audit kayıtlarını, müşteri profilini ve coverage gap bilgilerini evidence bundle içinde değerlendirerek AI destekli yönetici ve teknik rapor üretir."
      bullets={["Executive summary ve security score commentary", "Attack scenarios ve attack timeline", "PriorityActions, missingEvidence ve businessImpact alanları"]}
      controls={["Evidence bundle", "Strict JSON schema", "Platforma özel komut/click-path", "Doğrulama yöntemi"]}
      outcomes={["Yönetici için anlaşılır özet", "Teknik ekip için uygulanabilir çözüm", "Eksik kapsam ve kanıt boşluğu görünürlüğü"]}
    />
  );
}
