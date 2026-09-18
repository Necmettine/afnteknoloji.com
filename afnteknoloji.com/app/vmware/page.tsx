import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Image from "next/image";
import { CheckCircle, ArrowRight, Server, Cloud, Monitor, Shield } from "lucide-react";

const products = [
  {
    icon: Server,
    name: "VMware vSphere",
    desc: "Dünyanın en yaygın kullanılan sanallaştırma platformu. ESXi hypervisor ve vCenter Server ile fiziksel sunucularınızı sanal ortama taşıyın.",
    features: ["ESXi Hypervisor", "vCenter Server merkezi yönetim", "vMotion", "High Availability", "Distributed Resource Scheduler"],
  },
  {
    icon: Cloud,
    name: "VMware vSAN",
    desc: "Sunucu disklerini bir araya getirerek yüksek performanslı, hiper-yakınsanmış paylaşımlı depolama altyapısı oluşturun.",
    features: ["Yazılım tabanlı depolama", "All-Flash ve hibrit konfigürasyon", "Veri sıkıştırma", "Snapshot ve replikasyon", "vSphere entegrasyonu"],
  },
  {
    icon: Monitor,
    name: "VMware Horizon (VDI)",
    desc: "Sanal masaüstü altyapısı ile çalışanlarınıza her yerden, her cihazdan güvenli masaüstü deneyimi sunun.",
    features: ["Sanal masaüstü", "Uygulama sanallaştırma", "Bulut masaüstü hizmetleri", "Blast ve PCoIP", "Merkezi masaüstü yönetimi"],
  },
  {
    icon: Shield,
    name: "VMware NSX",
    desc: "Yazılım tanımlı ağ ve güvenlik platformuyla mikro-segmentasyon, dağıtık firewall ve ağ otomasyonu uygulayın.",
    features: ["Mikro-segmentasyon", "Dağıtık firewall", "VPN ve yük dengeleme", "Ağ otomasyonu", "Zero Trust mimarisi"],
  },
];

export default function VMwarePage() {
  return (
    <main className="min-h-screen bg-[#0A0E1A] text-white">
      <Header />

      <section className="relative overflow-hidden pt-40 pb-20">
        <div className="absolute inset-0 bg-gradient-to-br from-[#607078]/20 via-transparent to-[#F5A623]/5" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-16 lg:grid-cols-2">
            <div>
              <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#607078]/30 bg-[#607078]/20 px-4 py-2 text-sm font-semibold text-gray-300">
                VMware Enterprise Solution Partner
              </span>
              <h1 className="mb-6 text-5xl font-extrabold leading-tight">
                VMware ile
                <br />
                <span className="text-gradient">Sanallaştırma</span>
              </h1>
              <p className="mb-8 text-lg leading-relaxed text-gray-400">
                AFN Teknoloji, VMware Enterprise Solution Partner olarak vSphere, vSAN, Horizon VDI ve NSX ürünlerinde satış, kurulum, yapılandırma ve teknik destek hizmetleri sunmaktadır.
              </p>
              <div className="flex flex-wrap gap-4">
                <a href="/iletisim" className="flex items-center gap-2 rounded-xl bg-[#F5A623] px-7 py-4 font-bold text-black transition-all hover:bg-[#e6951a]">
                  Teklif Al <ArrowRight className="h-5 w-5" />
                </a>
                <a href="/cozumlerimiz/sanallastirma" className="glass flex items-center gap-2 rounded-xl px-7 py-4 font-semibold text-white transition-all hover:bg-white/10">
                  Sanallaştırma Çözümleri
                </a>
              </div>
            </div>
            <div className="flex items-center justify-center">
              <div className="rounded-3xl bg-white p-12 shadow-2xl">
                <Image src="/logos/vmware.svg" alt="VMware" width={280} height={100} className="h-20 w-auto object-contain" unoptimized />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#080C18] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { title: "Donanım Bağımsızlığı", desc: "Mevcut sunucu yatırımlarınızı koruyarak sanallaştırın." },
              { title: "Maliyet Tasarrufu", desc: "Sunucu konsolidasyonuyla donanım ve enerji maliyetleri düşer." },
              { title: "Yüksek Erişilebilirlik", desc: "HA ve vMotion ile plansız kesinti süresini en aza indirin." },
              { title: "Sertifikalı Ekip", desc: "Uzman ekibimiz projenizi uçtan uca yönetir." },
            ].map((item, i) => (
              <div key={i} className="gradient-border rounded-2xl p-6">
                <CheckCircle className="mb-3 h-8 w-8 text-[#607078]" />
                <h3 className="mb-2 font-bold text-white">{item.title}</h3>
                <p className="text-sm text-gray-400">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-16 text-center">
            <span className="text-sm font-semibold uppercase tracking-widest text-[#F5A623]">Ürün Portföyü</span>
            <h2 className="mt-3 mb-4 text-4xl font-extrabold">VMware Çözüm Ailesi</h2>
            <p className="mx-auto max-w-xl text-gray-400">Sunucu sanallaştırmasından yazılım tanımlı ağa kadar kapsamlı VMware portföyü.</p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2">
            {products.map((p) => (
              <div key={p.name} className="gradient-border rounded-2xl p-8 transition-all hover:-translate-y-1 hover:border-[#607078]/50">
                <div className="mb-4 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#607078]/20">
                    <p.icon className="h-5 w-5 text-gray-300" />
                  </div>
                  <h3 className="font-bold text-white">{p.name}</h3>
                </div>
                <p className="mb-5 text-sm leading-relaxed text-gray-400">{p.desc}</p>
                <ul className="space-y-2">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-gray-300">
                      <CheckCircle className="h-4 w-4 flex-shrink-0 text-gray-400" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#080C18] py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-16 text-center">
            <h2 className="text-4xl font-extrabold">VMware Geçiş Süreci</h2>
          </div>
          <div className="grid gap-6 sm:grid-cols-4">
            {[
              { step: "01", title: "Keşif", desc: "Mevcut fiziksel altyapınız analiz edilir, sanallaştırma uyumluluğu değerlendirilir." },
              { step: "02", title: "Tasarım", desc: "Kapasite planlaması, küme mimarisi ve lisans planı hazırlanır." },
              { step: "03", title: "Geçiş", desc: "Fizikselden sanala geçiş kontrollü şekilde gerçekleştirilir." },
              { step: "04", title: "Optimizasyon", desc: "Performans izleme ve HA politikaları yapılandırılır." },
            ].map((s) => (
              <div key={s.step} className="gradient-border rounded-2xl p-6 text-center">
                <div className="mb-3 text-4xl font-black text-[#607078]/40">{s.step}</div>
                <h3 className="mb-2 font-bold text-white">{s.title}</h3>
                <p className="text-sm text-gray-400">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-3xl px-4 text-center">
          <h2 className="mb-4 text-3xl font-extrabold">Sanallaştırma projenizi başlatalım</h2>
          <p className="mb-8 text-gray-400">Uzman ekibimizden ücretsiz keşif değerlendirmesi alın.</p>
          <a href="/iletisim" className="inline-flex items-center gap-2 rounded-xl bg-[#F5A623] px-8 py-4 font-bold text-black transition-all hover:bg-[#e6951a]">
            Ücretsiz Keşif Talebi <ArrowRight className="h-5 w-5" />
          </a>
        </div>
      </section>

      <Footer />
    </main>
  );
}
