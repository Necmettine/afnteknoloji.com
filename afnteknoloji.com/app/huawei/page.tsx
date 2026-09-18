import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Image from "next/image";
import { CheckCircle, ArrowRight, Server, Cloud, Database, Wifi, HardDrive, RefreshCw, GitBranch, Archive, LayoutGrid, Move } from "lucide-react";

const services = [
  { icon: Database, name: "Object Storage (OBS)", color: "#CF0A2C", desc: "Huawei OceanStor Pacific ile petabayt ölçeğinde nesne depolama.", features: ["S3 uyumluluğu", "Ölçeklenebilir kapasite", "Veri sıkıştırma", "Çok bölgeli replikasyon"] },
  { icon: HardDrive, name: "Sanal Makine Yedekleme", color: "#0A6ECF", desc: "Huawei altyapısı üzerinde çalışan sanal makineler için yedekleme ve kurtarma.", features: ["Uygulama tutarlı yedekleme", "Tam ve artımlı yedekleme", "VMware ve Hyper-V desteği", "Anında kurtarma"] },
  { icon: Archive, name: "Bare Metal / Boot Yedekleme", color: "#107C10", desc: "Fiziksel sunucuların işletim sistemi dahil tüm disk imajını yedekleyin.", features: ["Tam disk imajı", "Bare Metal Recovery", "Farklı donanıma geri yükleme", "Şifreli yedek transferi"] },
  { icon: Move, name: "On-Premise Migrasyon", color: "#F5A623", desc: "Mevcut fiziksel veya sanal altyapınızı Huawei platformuna kontrollü taşıyın.", features: ["P2V ve V2V geçiş", "Canlı migrasyon", "Uyumluluk analizi", "Geri alma planı"] },
  { icon: GitBranch, name: "Cluster Çözümleri", color: "#8B5CF6", desc: "Yüksek erişilebilirlik gerektiren uygulamalar için kümeleme altyapısı.", features: ["Active-Active / Active-Passive", "Failover", "Quorum yönetimi", "Geo-cluster"] },
  { icon: Server, name: "FusionServer Sunucular", color: "#CF0A2C", desc: "Rack, blade ve yüksek yoğunluklu sunucu modelleriyle kurumsal iş yüklerini taşıyın.", features: ["Rack ve blade sunucu", "Intel ve Kunpeng işlemci", "Uzak yönetim", "NVMe desteği"] },
  { icon: Database, name: "OceanStor Depolama", color: "#0A6ECF", desc: "All-Flash ve hibrit depolama sistemleriyle yüksek IOPS ve düşük gecikme.", features: ["NFS, CIFS, iSCSI, FC", "Snapshot ve replikasyon", "Thin provisioning", "Yüksek erişilebilirlik"] },
  { icon: Wifi, name: "CloudEngine Ağ Anahtarları", color: "#107C10", desc: "Veri merkezi ve kampüs ağı için yüksek kapasiteli anahtar altyapısı.", features: ["10G / 25G / 100G", "SDN ve VXLAN", "PoE desteği", "ZTP"] },
  { icon: Cloud, name: "FusionCloud Özel Bulut", color: "#8B5CF6", desc: "Kendi veri merkezinizde özel bulut deneyimi yaşatın.", features: ["FusionSphere", "FusionAccess", "Self-servis portal", "Hibrit bulut entegrasyonu"] },
  { icon: LayoutGrid, name: "HCI Altyapı", color: "#F5A623", desc: "Sunucu, depolama ve ağı tek kutuda birleştiren hiper-yakınsanmış yapı.", features: ["FusionCube", "Doğrusal ölçekleme", "Merkezi yönetim", "NVMe depolama"] },
  { icon: RefreshCw, name: "Felaket Kurtarma", color: "#0A6ECF", desc: "RPO ve RTO hedeflerinize uygun felaket kurtarma çözümleri.", features: ["Senkron / asenkron replikasyon", "DR testi", "Uzak site koruması", "Sürekli koruma"] },
];

const stats = [
  { val: "Elite", label: "Partner Seviyesi" },
  { val: "HCIA/HCIP/HCIE", label: "Sertifika Seviyeleri" },
  { val: "100+", label: "Tamamlanan Proje" },
  { val: "7/24", label: "Teknik Destek" },
];

export default function HuaweiPage() {
  return (
    <main className="min-h-screen bg-[#0A0E1A] text-white">
      <Header />

      <section className="relative overflow-hidden pt-40 pb-24">
        <div className="absolute inset-0 bg-gradient-to-br from-[#CF0A2C]/10 via-transparent to-[#0A6ECF]/5" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-16 lg:grid-cols-2">
            <div>
              <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#CF0A2C]/20 bg-[#CF0A2C]/10 px-4 py-2 text-sm font-semibold text-[#CF0A2C]">
                Huawei Elite Partner
              </span>
              <h1 className="mb-6 text-5xl font-extrabold leading-tight">
                Huawei ile Uçtan Uca
                <br />
                <span className="text-gradient">Akıllı Altyapı</span>
              </h1>
              <p className="mb-8 text-lg leading-relaxed text-gray-400">
                Object storage&apos;dan bare metal yedeklemeye, on-premise migrasyondan kümeleme çözümlerine kadar Huawei&apos;nin kurumsal portföyünde satış, kurulum ve bakım desteği sunuyoruz.
              </p>
              <div className="flex flex-wrap gap-4">
                <a href="/iletisim" className="flex items-center gap-2 rounded-xl bg-[#F5A623] px-7 py-4 font-bold text-black transition-all hover:bg-[#e6951a] hover:shadow-xl hover:shadow-orange-500/25">
                  Teklif Al <ArrowRight className="h-5 w-5" />
                </a>
                <a href="/iletisim" className="glass flex items-center gap-2 rounded-xl px-7 py-4 font-semibold text-white transition-all hover:bg-white/10">
                  Ücretsiz Analiz
                </a>
              </div>
            </div>
            <div className="flex items-center justify-center">
              <div className="rounded-3xl bg-white p-12 shadow-2xl">
                <Image src="/logos/huawei.svg" alt="Huawei" width={280} height={100} className="h-20 w-auto object-contain" unoptimized />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#080C18] py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
            {stats.map((s, i) => (
              <div key={i} className="gradient-border rounded-2xl p-6 text-center">
                <div className="mb-1 text-2xl font-black text-[#CF0A2C]">{s.val}</div>
                <div className="text-sm text-gray-400">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-16 text-center">
            <span className="text-sm font-semibold uppercase tracking-widest text-[#F5A623]">Hizmetlerimiz</span>
            <h2 className="mt-3 mb-4 text-4xl font-extrabold">Sunduğumuz Huawei Çözümleri</h2>
            <p className="mx-auto max-w-2xl text-gray-400">
              Donanım satışından yazılım lisansına, proje tasarımından 7/24 bakım desteğine kadar Huawei ekosisteminde hizmet veriyoruz.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <div key={s.name} className="gradient-border group rounded-2xl p-7 transition-all hover:-translate-y-1">
                <div className="mb-4 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl" style={{ backgroundColor: `${s.color}20` }}>
                    <s.icon className="h-5 w-5" style={{ color: s.color }} />
                  </div>
                  <h3 className="font-bold text-white">{s.name}</h3>
                </div>
                <p className="mb-5 text-sm leading-relaxed text-gray-400">{s.desc}</p>
                <ul className="space-y-2">
                  {s.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-gray-300">
                      <CheckCircle className="h-4 w-4 flex-shrink-0" style={{ color: s.color }} />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
