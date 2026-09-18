import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Monitor, Network, HardDrive, Laptop, CheckCircle, Wrench, HeadphonesIcon, ShoppingCart } from "lucide-react";

export const metadata = { title: "Asus Kurumsal Çözümleri | AFN Teknoloji", description: "Asus ExpertBook, ProArt iş istasyonları, ExpertWiFi ve NAS çözümleri. Kurumsal satış ve destek." };

const color = "#0A3F88";

const features = [
  { icon: Laptop, title: "ExpertBook Kurumsal Laptop", desc: "MIL-STD dayanıklılık sertifikalı, uzun pil ömürlü kurumsal iş bilgisayarları." },
  { icon: Monitor, title: "ProArt İş İstasyonları", desc: "İçerik üreticileri ve mühendisler için NVIDIA RTX destekli yüksek performanslı iş istasyonları." },
  { icon: Network, title: "ExpertWiFi & ZenWiFi Pro", desc: "Kurumsal sınıf WiFi 6/6E mesh ve access point çözümleriyle güçlü kablosuz ağ." },
  { icon: HardDrive, title: "NAS Depolama", desc: "Asus ExpertNAS ile kurumsal depolama; RAID, snapshot ve bulut yedekleme özellikleri." },
];

const products = [
  { name: "Asus ExpertBook B serisi", desc: "B5 ve B9 serisi ultra-hafif kurumsal laptoplar; TPM 2.0, vPro ve Thunderbolt 4.", tags: ["ExpertBook B5", "ExpertBook B9", "vPro", "Thunderbolt 4", "MIL-STD-810H"] },
  { name: "Asus ExpertBook P serisi", desc: "Güçlü işlemci ve uzun pil ömrüyle ofis kullanıcıları için ideal kurumsal laptop.", tags: ["P1503", "P2540", "P5440", "i5/i7", "16h Pil"] },
  { name: "Asus ProArt Studiobook & Station", desc: "OLED ekranlı creator laptoplar ve ASUS ProArt Station iş istasyonları.", tags: ["ProArt 16", "ProArt Station PD5", "RTX 4090", "OLED", "PANTONE"] },
  { name: "Asus ExpertWiFi & WiFi 6 AP", desc: "Otel, ofis ve kampüs için kurumsal sınıf Wi-Fi 6 access pointler.", tags: ["EBP15", "EBR63", "WiFi 6", "PoE", "Captive Portal"] },
  { name: "Asus ExpertCenter Mini PC & Tower", desc: "Ofis kullanımı için kompakt masaüstü ve tower PC çözümleri.", tags: ["PN Series Mini PC", "D500TC Tower", "i5/i7/i9", "vPro"] },
  { name: "Asus NAS & ZenWiFi Pro", desc: "SMB için NAS depolama ve kurumsal mesh WiFi 6E tri-band çözümler.", tags: ["NAS", "ZenWiFi Pro ET12", "WiFi 6E", "RAID", "VPN"] },
];

const services = [
  { icon: ShoppingCart, title: "Kurumsal Satış", desc: "Asus kurumsal ürünlerinde toplu alım, hızlı teslimat ve özel fiyat anlaşmaları." },
  { icon: Wrench, title: "Kurulum & Konfigürasyon", desc: "Laptop imaj oluşturma, domain join, access point kurulumu ve network entegrasyonu." },
  { icon: HeadphonesIcon, title: "Garanti & Teknik Destek", desc: "Asus garanti yönetimi, yerinde servis koordinasyonu ve teknik destek hizmetleri." },
];

export default function AsusPage() {
  return (
    <main className="min-h-screen bg-[#0A0E1A]">
      <Header />
      <section className="relative overflow-hidden px-4 pt-32 pb-20">
        <div className="absolute inset-0" style={{ background: `radial-gradient(ellipse at top left, ${color}18 0%, transparent 60%)` }} />
        <div className="relative z-10 mx-auto max-w-5xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium" style={{ borderColor: `${color}40`, background: `${color}15`, color: "#5B8DD9" }}>
            <Monitor className="h-4 w-4" />
            Asus Kurumsal Yetkili Satış & Servis
          </div>
          <h1 className="mb-6 text-4xl font-black leading-tight text-white md:text-6xl">
            Asus ile <span style={{ color: "#5B8DD9" }}>Kurumsal Bilişim</span>
          </h1>
          <p className="mx-auto max-w-3xl text-xl leading-relaxed text-gray-400">
            AFN Teknoloji olarak Asus ExpertBook kurumsal laptop, ProArt iş istasyonu ve ExpertWiFi ürünlerinde satış, kurulum ve teknik destek hizmetleri sunuyoruz.
          </p>
          <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
            <a href="/iletisim" className="rounded-xl px-8 py-4 font-bold text-white transition-all hover:shadow-lg" style={{ background: color }}>
              Teklif Al
            </a>
            <a href="/cozumlerimiz" className="rounded-xl border border-white/20 px-8 py-4 font-semibold text-white transition-all hover:bg-white/5">
              Çözümlerimiz
            </a>
          </div>
        </div>
      </section>

      <section className="px-4 py-16">
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-12 text-center text-3xl font-bold text-white">Neden Asus Kurumsal?</h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {features.map((f) => (
              <div key={f.title} className="rounded-2xl border border-white/8 bg-white/3 p-6">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl" style={{ background: `${color}30` }}>
                  <f.icon className="h-6 w-6 text-blue-400" />
                </div>
                <h3 className="mb-2 font-bold text-white">{f.title}</h3>
                <p className="text-sm leading-relaxed text-gray-400">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-16">
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-4 text-center text-3xl font-bold text-white">Asus Ürün Portföyü</h2>
          <p className="mb-12 text-center text-gray-400">Toplu satış, kurulum ve servis hizmetleri sunuyoruz.</p>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {products.map((p) => (
              <div key={p.name} className="rounded-2xl border border-white/8 bg-white/3 p-6">
                <div className="mb-3 flex items-start gap-3">
                  <CheckCircle className="mt-0.5 h-5 w-5 flex-shrink-0 text-blue-400" />
                  <h3 className="font-bold text-white">{p.name}</h3>
                </div>
                <p className="mb-4 pl-8 text-sm leading-relaxed text-gray-400">{p.desc}</p>
                <div className="flex flex-wrap gap-2 pl-8">
                  {p.tags.map((tag) => (
                    <span key={tag} className="rounded-full px-3 py-1 text-xs border border-blue-500/20 bg-blue-500/10 text-blue-400">{tag}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-16">
        <div className="mx-auto max-w-5xl">
          <h2 className="mb-12 text-center text-3xl font-bold text-white">Hizmetlerimiz</h2>
          <div className="grid gap-6 md:grid-cols-3">
            {services.map((s) => (
              <div key={s.title} className="rounded-2xl border border-white/8 bg-white/3 p-6 text-center">
                <div className="mb-4 mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-500/15">
                  <s.icon className="h-7 w-7 text-blue-400" />
                </div>
                <h3 className="mb-2 font-bold text-white">{s.title}</h3>
                <p className="text-sm leading-relaxed text-gray-400">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-20">
        <div className="mx-auto max-w-3xl rounded-3xl border border-blue-500/20 p-12 text-center" style={{ background: "linear-gradient(135deg, rgba(10,63,136,0.15), rgba(10,63,136,0.06))" }}>
          <h2 className="mb-4 text-3xl font-black text-white">Asus Kurumsal Teklifi Alın</h2>
          <p className="mb-8 text-gray-400">Kurumunuzun bilişim ihtiyaçları için uzman ekibimizle iletişime geçin.</p>
          <a href="/iletisim" className="inline-block rounded-xl px-10 py-4 text-lg font-bold text-white transition-all hover:shadow-lg" style={{ background: color }}>
            Bizimle İletişime Geçin
          </a>
        </div>
      </section>
      <Footer />
    </main>
  );
}
