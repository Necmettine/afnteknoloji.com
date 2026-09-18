import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Image from "next/image";
import { Shield, Users, Award, Clock } from "lucide-react";

export const metadata = { title: "Hakkımızda | AFN Teknoloji" };

const values = [
  { icon: Shield, title: "Güvenilirlik", desc: "10+ yıllık deneyimimizle müşteri memnuniyeti odaklı hizmet anlayışı." },
  { icon: Users, title: "Uzman Ekip", desc: "Sertifikalı mühendisler ve teknik uzmanlardan oluşan deneyimli kadro." },
  { icon: Award, title: "Partner Sertifikaları", desc: "Microsoft, Huawei, VMware, Veeam ve Fortinet yetkili çözüm ortaklıkları." },
  { icon: Clock, title: "7/24 Destek", desc: "Kesintisiz teknik destek ile iş sürekliliğinizi güvence altına alıyoruz." },
];

export default function HakkimizdaPage() {
  return (
    <main>
      <Header />
      <section className="min-h-screen bg-[#0A0E1A] pt-32 pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-16 text-center">
            <span className="text-sm font-semibold uppercase tracking-widest text-[#F5A623]">Kimiz?</span>
            <h1 className="mt-3 mb-4 text-4xl font-extrabold">Hakkımızda</h1>
            <p className="mx-auto max-w-2xl text-lg leading-relaxed text-gray-400">
              AFN Teknoloji, 2008 yılından bu yana kurumsal BT altyapısı, sistem güvenliği ve teknoloji çözümleri alanında faaliyet gösteren, Türkiye&apos;nin önde gelen BT hizmet şirketlerinden biridir.
            </p>
          </div>

          <div className="mb-20 grid items-center gap-16 lg:grid-cols-2">
            <div>
              <h2 className="mb-6 text-3xl font-bold">Vizyonumuz</h2>
              <p className="mb-6 leading-relaxed text-gray-400">
                Teknoloji dünyasında sürekli değişen dinamiklere ayak uydurarak müşterilerimize en güncel ve güvenilir BT çözümlerini sunmayı hedefliyoruz. Kurumsal yapıların dijital dönüşüm süreçlerinde stratejik bir iş ortağı olmak temel misyonumuzdur.
              </p>
              <p className="leading-relaxed text-gray-400">
                Maltepe, Beylikdüzü ve Malkara (Tekirdağ) ofislerimizden İstanbul, Trakya genelinde ve tüm Türkiye&apos;ye hizmet veriyoruz. 500&apos;den fazla kurumsal müşterimize 7/24 teknik destek sağlıyoruz.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { val: "2008", label: "Kuruluş Yılı" },
                { val: "500+", label: "Kurumsal Müşteri" },
                { val: "28+", label: "Partner Marka" },
                { val: "7/24", label: "Teknik Destek" },
              ].map((s) => (
                <div key={s.label} className="gradient-border rounded-2xl p-6 text-center">
                  <div className="text-3xl font-black text-[#F5A623]">{s.val}</div>
                  <div className="mt-1 text-sm text-gray-400">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v) => (
              <div key={v.title} className="glass rounded-2xl p-6 transition-all hover:-translate-y-1 hover:border-[#F5A623]/30">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#F5A623]/10">
                  <v.icon className="h-6 w-6 text-[#F5A623]" />
                </div>
                <h3 className="mb-2 font-bold text-white">{v.title}</h3>
                <p className="text-sm leading-relaxed text-gray-500">{v.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-24">
            <div className="mb-12 text-center">
              <span className="text-sm font-semibold uppercase tracking-widest text-[#F5A623]">Yetkili Çözüm Ortaklıkları</span>
              <h2 className="mt-3 mb-4 text-3xl font-bold text-white">Sertifikalarımız ve Partner Statülerimiz</h2>
              <p className="mx-auto max-w-2xl text-gray-400">
                Dünyanın önde gelen teknoloji markalarının yetkili çözüm ortağı ve sertifikalı satıcısıyız.
              </p>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {[
                {
                  brand: "Microsoft",
                  level: "Microsoft Partner",
                  desc: "Microsoft 365, Azure, Windows Server ve Exchange çözümlerinde yetkili partner.",
                  color: "#00A4EF",
                  badge: "Partner",
                },
                {
                  brand: "Huawei",
                  level: "Huawei Partner",
                  desc: "Huawei Enterprise ağ, sunucu ve bulut altyapısı çözümlerinde yetkili distribütör.",
                  color: "#CF0A2C",
                  badge: "Enterprise Partner",
                },
                {
                  brand: "VMware",
                  level: "VMware Partner",
                  desc: "vSphere, vCenter ve NSX sanallaştırma platformlarında sertifikalı çözüm ortağı.",
                  color: "#607078",
                  badge: "Solution Partner",
                },
                {
                  brand: "Veeam",
                  level: "Veeam Silver Partner",
                  desc: "Yedekleme, replikasyon ve felaket kurtarma çözümlerinde Silver Partner statüsü.",
                  color: "#007DB8",
                  badge: "Silver Partner",
                },
                {
                  brand: "Fortinet",
                  level: "Fortinet Partner",
                  desc: "FortiGate güvenlik duvarı, FortiAnalyzer ve FortiManager yetkili satıcısı.",
                  color: "#EE3124",
                  badge: "Authorized Reseller",
                },
                {
                  brand: "Zimbra",
                  level: "Zimbra Türkiye Distribütörü",
                  desc: "Zimbra kurumsal e-posta çözümlerinde Türkiye resmi distribütörü.",
                  color: "#EC532B",
                  badge: "Official Distributor",
                },
              ].map((cert) => (
                <div key={cert.brand} className="group rounded-2xl border border-white/8 bg-white/3 p-6 transition-all hover:border-white/20">
                  <div className="mb-4 flex items-start justify-between">
                    <div className="flex h-14 w-14 items-center justify-center rounded-xl text-2xl font-black" style={{ backgroundColor: `${cert.color}20`, color: cert.color }}>
                      {cert.brand.charAt(0)}
                    </div>
                    <span className="rounded-full border px-3 py-1 text-xs font-bold" style={{ color: cert.color, borderColor: `${cert.color}40`, backgroundColor: `${cert.color}15` }}>
                      {cert.badge}
                    </span>
                  </div>
                  <h3 className="mb-1 text-lg font-bold text-white transition-colors group-hover:text-[#F5A623]">{cert.brand}</h3>
                  <div className="mb-3 text-xs font-semibold" style={{ color: cert.color }}>
                    {cert.level}
                  </div>
                  <p className="text-sm leading-relaxed text-gray-500">{cert.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-24 text-center">
            <span className="text-sm font-semibold uppercase tracking-widest text-[#F5A623]">Resmi Belge</span>
            <h2 className="mt-3 mb-4 text-3xl font-bold text-white">Yetki Belgemiz</h2>
            <p className="mx-auto mb-10 max-w-xl text-gray-400">
              Resmi makamlar tarafından düzenlenen ISO/IEC 27001 yetki belgemiz ile güvenilir hizmet sunuyoruz.
            </p>
            <div className="inline-block max-w-md overflow-hidden">
              <Image src="/iso-27001.jpg" alt="AFN Teknoloji ISO 27001 Yetki Belgesi" width={800} height={1100} className="h-auto w-full scale-[1.04] origin-center" unoptimized />
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
