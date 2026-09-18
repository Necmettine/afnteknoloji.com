import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Monitor, HardDrive, Smartphone, LayoutDashboard, CheckCircle, Wrench, HeadphonesIcon, ShoppingCart } from "lucide-react";

export const metadata = { title: "Samsung Kurumsal Çözümleri | AFN Teknoloji", description: "Samsung Smart Signage, SSD depolama, Galaxy kurumsal cihazlar ve Knox güvenlik. Satış ve destek." };

const color = "#1428A0";

const features = [
  { icon: Monitor, title: "Smart Signage & Display", desc: "Ticari ekranlar, video duvarları ve etkileşimli beyaz tahta çözümleriyle dijital dönüşüm." },
  { icon: HardDrive, title: "Kurumsal SSD Depolama", desc: "PM serisi enterprise NVMe SSD ve SAS disklerle veri merkezi performansını artırın." },
  { icon: Smartphone, title: "Galaxy for Business", desc: "Galaxy S/A serisi kurumsal akıllı telefonlar ve Knox güvenlik platformu." },
  { icon: LayoutDashboard, title: "Samsung Knox", desc: "Kurumsal mobil güvenlik; MDM entegrasyonu, uygulama yönetimi ve uzaktan silme." },
];

const products = [
  { name: "Samsung Smart Signage (QM/QH Serisi)", desc: "4K/8K çözünürlüklü ticari ekranlar; 24/7 çalışma, dahili MagicINFO CMS.", tags: ["QM65B", "QH75B", "OM75R", "4K", "MagicINFO"] },
  { name: "Samsung Flip & WAM (İnteraktif Ekran)", desc: "Dokunmatik dijital beyaz tahta; toplantı odaları ve eğitim için ideal.", tags: ["Flip 3", "Flip 4", "55\"", "75\"", "85\""] },
  { name: "Samsung Video Wall (VM/UD Serisi)", desc: "Sorunsuz bezel ile büyük format video duvar kurulumları.", tags: ["VM55T-E", "UD55E", "3.5mm Bezel", "FHD", "Videowall"] },
  { name: "Samsung PM/SM Enterprise SSD", desc: "Veri merkezi için NVMe U.2 ve M.2 SSD; yüksek IOPS ve endürans.", tags: ["PM9A3", "SM883", "PM863a", "NVMe", "U.2"] },
  { name: "Samsung Galaxy Enterprise Edition", desc: "Knox Vault güvenlik çipi, MDM entegrasyonu ve 4 yıl garanti desteğiyle kurumsal akıllı telefon.", tags: ["Galaxy S24", "Galaxy A55", "Knox", "MDM", "EE"] },
  { name: "Samsung DeX & Monitör", desc: "Galaxy DeX ile masaüstü deneyimi ve Samsung iş monitörleri.", tags: ["DeX", "S27CM703", "4K UHD", "USB-C", "PBP"] },
];

const services = [
  { icon: ShoppingCart, title: "Kurumsal Satış & Toplu Alım", desc: "Samsung kurumsal ekranlar, SSD ve mobil cihazlarda rekabetçi fiyat ve toplu alım anlaşmaları." },
  { icon: Wrench, title: "Kurulum & Entegrasyon", desc: "Ekran montajı, video duvar kurulumu, MagicINFO CMS kurulumu ve Knox MDM entegrasyonu." },
  { icon: HeadphonesIcon, title: "Teknik Destek & Bakım", desc: "Samsung yetkili servis koordinasyonu, garanti yönetimi ve periyodik bakım hizmetleri." },
];

export default function SamsungPage() {
  return (
    <main className="min-h-screen bg-[#0A0E1A]">
      <Header />
      <section className="relative overflow-hidden px-4 pt-32 pb-20">
        <div className="absolute inset-0" style={{ background: `radial-gradient(ellipse at top left, ${color}20 0%, transparent 60%)` }} />
        <div className="relative z-10 mx-auto max-w-5xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium" style={{ borderColor: `${color}60`, background: `${color}25`, color: "#6B82E8" }}>
            <Monitor className="h-4 w-4" />
            Samsung Kurumsal Yetkili Satış & Servis
          </div>
          <h1 className="mb-6 text-4xl font-black leading-tight text-white md:text-6xl">
            Samsung ile <span style={{ color: "#6B82E8" }}>Dijital Dönüşüm</span>
          </h1>
          <p className="mx-auto max-w-3xl text-xl leading-relaxed text-gray-400">
            AFN Teknoloji olarak Samsung Smart Signage, enterprise SSD, Galaxy kurumsal cihazlar ve Knox güvenlik çözümlerinde satış, kurulum ve destek sunuyoruz.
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
          <h2 className="mb-12 text-center text-3xl font-bold text-white">Neden Samsung Kurumsal?</h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {features.map((f) => (
              <div key={f.title} className="rounded-2xl border border-white/8 bg-white/3 p-6">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl" style={{ background: `${color}30` }}>
                  <f.icon className="h-6 w-6" style={{ color: "#6B82E8" }} />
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
          <h2 className="mb-4 text-center text-3xl font-bold text-white">Samsung Ürün Portföyü</h2>
          <p className="mb-12 text-center text-gray-400">Kurumsal ekran, depolama ve mobil çözümlerde satış, kurulum ve destek hizmetleri.</p>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {products.map((p) => (
              <div key={p.name} className="rounded-2xl border border-white/8 bg-white/3 p-6">
                <div className="mb-3 flex items-start gap-3">
                  <CheckCircle className="mt-0.5 h-5 w-5 flex-shrink-0" style={{ color: "#6B82E8" }} />
                  <h3 className="font-bold text-white">{p.name}</h3>
                </div>
                <p className="mb-4 pl-8 text-sm leading-relaxed text-gray-400">{p.desc}</p>
                <div className="flex flex-wrap gap-2 pl-8">
                  {p.tags.map((tag) => (
                    <span key={tag} className="rounded-full px-3 py-1 text-xs" style={{ border: `1px solid ${color}50`, background: `${color}20`, color: "#6B82E8" }}>{tag}</span>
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
                <div className="mb-4 mx-auto flex h-14 w-14 items-center justify-center rounded-2xl" style={{ background: `${color}20` }}>
                  <s.icon className="h-7 w-7" style={{ color: "#6B82E8" }} />
                </div>
                <h3 className="mb-2 font-bold text-white">{s.title}</h3>
                <p className="text-sm leading-relaxed text-gray-400">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-20">
        <div className="mx-auto max-w-3xl rounded-3xl border p-12 text-center" style={{ borderColor: `${color}40`, background: `linear-gradient(135deg, ${color}15, ${color}06)` }}>
          <h2 className="mb-4 text-3xl font-black text-white">Samsung Kurumsal Teklifi Alın</h2>
          <p className="mb-8 text-gray-400">Dijital ekran, depolama veya mobil cihaz ihtiyaçlarınız için uzman ekibimizle iletişime geçin.</p>
          <a href="/iletisim" className="inline-block rounded-xl px-10 py-4 text-lg font-bold text-white transition-all hover:shadow-lg" style={{ background: color }}>
            Bizimle İletişime Geçin
          </a>
        </div>
      </section>
      <Footer />
    </main>
  );
}
