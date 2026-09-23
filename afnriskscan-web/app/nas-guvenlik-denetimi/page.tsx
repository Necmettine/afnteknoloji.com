import type { Metadata } from "next";
import { SeoLandingPage } from "../../components/SeoLandingPage";

export const metadata: Metadata = {
  title: "NAS Güvenlik Denetimi | Synology QNAP Riskleri | AfnRiskScan",
  description: "NAS guest/public share, geniş paylaşım izinleri, yönetim yüzeyi ve storage risklerini AfnRiskScan ile raporlayın.",
};

export default function Page() {
  return (
    <SeoLandingPage
      title="NAS ve dosya paylaşım risklerini görünür kılın"
      description="AfnRiskScan, NAS ve dosya paylaşım yüzeylerinde guest/public share, geniş paylaşım izinleri ve yönetim erişimi risklerini diğer ağ bulgularıyla birlikte değerlendirir."
      bullets={["Synology / QNAP ve generic NAS sinyalleri", "Public share ve geniş izin riskleri", "Dosya paylaşımını iş etkisiyle ilişkilendirme"]}
      controls={["NAS guest/public share", "Everyone erişimli share", "SMB null session", "SMBv1", "Management plane görünürlüğü"]}
      outcomes={["Paylaşım izinleri için kapatma listesi", "Veri sızıntısı risk görünümü", "Varlık bazlı kanıt"]}
    />
  );
}
