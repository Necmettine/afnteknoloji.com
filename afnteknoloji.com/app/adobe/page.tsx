import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Layers, FileText, Video, Globe, CheckCircle, Wrench, HeadphonesIcon, ShoppingCart } from "lucide-react";

export const metadata = { title: "Adobe Kurumsal Yazılım Çözümleri | AFN Teknoloji", description: "Adobe Creative Cloud, Acrobat, Sign ve kurumsal lisanslama. VIP satışı ve teknik destek." };

const color = "#FF0000";

const features = [
  { icon: Layers, title: "Creative Cloud Kurumsal", desc: "Photoshop, Illustrator, Premiere Pro ve tüm Creative Cloud uygulamaları tek lisansla." },
  { icon: FileText, title: "Acrobat & Adobe Sign", desc: "PDF oluşturma, düzenleme, elektronik imza ve belge iş akışı otomasyonu." },
  { icon: Video, title: "Video & Ses Prodüksiyon", desc: "Premiere Pro, After Effects, Audition ile kurumsal video prodüksiyon çözümleri." },
  { icon: Globe, title: "Adobe Experience Cloud", desc: "Dijital pazarlama, analitik ve kişiselleştirilmiş içerik yönetim platformu." },
];

const products = [
  { name: "Adobe Creative Cloud All Apps", desc: "20+ uygulama; Photoshop, Illustrator, InDesign, Premiere Pro, After Effects ve daha fazlası.", tags: ["Photoshop", "Illustrator", "InDesign", "Premiere Pro", "After Effects"] },
  { name: "Adobe Acrobat Pro DC", desc: "Gelişmiş PDF düzenleme, dönüştürme, form oluşturma ve şifreleme özellikleri.", tags: ["Acrobat Pro", "PDF", "Form", "OCR", "Şifreleme"] },
  { name: "Adobe Sign (e-İmza)", desc: "Hukuki geçerliliği olan elektronik imza; sözleşme, onay ve form imzalama.", tags: ["eSign", "e-İmza", "API", "Workflow", "Audit Trail"] },
  { name: "Adobe Substance 3D", desc: "3D tasarım, materyal oluşturma ve render için profesyonel araçlar.", tags: ["Substance Painter", "Substance Designer", "3D Assets", "Stager"] },
  { name: "Adobe Stock & Fonts", desc: "Yüksek kaliteli stok fotoğraf, video, şablon ve font kütüphanesi.", tags: ["Stock", "Fonts", "Templates", "Vectors", "4K Video"] },
  { name: "Adobe VIP Kurumsal Lisanslama", desc: "Value Incentive Plan ile yönetilebilir kurumsal lisans; esneklik ve maliyet tasarrufu.", tags: ["VIP", "Team", "Enterprise", "Annual", "Transactional"] },
];

const services = [
  { icon: ShoppingCart, title: "Adobe VIP Lisans Satışı", desc: "Adobe yetkili reseller olarak VIP team ve enterprise lisans satışı, yenileme ve upgrade." },
  { icon: Wrench, title: "Dağıtım & Kurulum", desc: "Adobe Admin Console kurulumu, SSO entegrasyonu, kitlesel uygulama dağıtımı (SCCM/Intune)." },
  { icon: HeadphonesIcon, title: "Lisans Yönetimi & Destek", desc: "Lisans kullanım takibi, lisans optimizasyonu ve teknik kullanım desteği." },
];

export default function AdobePage() {
  return (
    <main className="min-h-screen bg-[#0A0E1A]">
      <Header />
      <section className="relative overflow-hidden px-4 pt-32 pb-20">
        <div className="absolute inset-0" style={{ background: `radial-gradient(ellipse at top left, ${color}15 0%, transparent 60%)` }} />
        <div className="relative z-10 mx-auto max-w-5xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium" style={{ borderColor: `${color}40`, background: `${color}15`, color }}>
            <Layers className="h-4 w-4" />
            Adobe Yetkili Lisans Satıcısı (VIP)
          </div>
          <h1 className="mb-6 text-4xl font-black leading-tight text-white md:text-6xl">
            Adobe ile <span style={{ color }}>Yaratıcı Çözümler</span>
          </h1>
          <p className="mx-auto max-w-3xl text-xl leading-relaxed text-gray-400">
            AFN Teknoloji olarak Adobe Creative Cloud, Acrobat ve kurumsal yazılım lisanslarında VIP satışı, dağıtım ve teknik destek hizmetleri sunuyoruz.
          </p>
          <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
            <a href="/iletisim" className="rounded-xl px-8 py-4 font-bold text-white transition-all hover:shadow-lg" style={{ background: color }}>
              Lisans Teklifi Al
            </a>
            <a href="/cozumlerimiz" className="rounded-xl border border-white/20 px-8 py-4 font-semibold text-white transition-all hover:bg-white/5">
              Çözümlerimiz
            </a>
          </div>
        </div>
      </section>

      <section className="px-4 py-16">
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-12 text-center text-3xl font-bold text-white">Neden Adobe?</h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {features.map((f) => (
              <div key={f.title} className="rounded-2xl border border-white/8 bg-white/3 p-6">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl" style={{ background: `${color}18` }}>
                  <f.icon className="h-6 w-6" style={{ color }} />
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
          <h2 className="mb-4 text-center text-3xl font-bold text-white">Adobe Ürün Portföyü</h2>
          <p className="mb-12 text-center text-gray-400">Adobe VIP lisans satışı, Admin Console kurulumu ve lisans yönetimi hizmetleri.</p>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {products.map((p) => (
              <div key={p.name} className="rounded-2xl border border-white/8 bg-white/3 p-6">
                <div className="mb-3 flex items-start gap-3">
                  <CheckCircle className="mt-0.5 h-5 w-5 flex-shrink-0" style={{ color }} />
                  <h3 className="font-bold text-white">{p.name}</h3>
                </div>
                <p className="mb-4 pl-8 text-sm leading-relaxed text-gray-400">{p.desc}</p>
                <div className="flex flex-wrap gap-2 pl-8">
                  {p.tags.map((tag) => (
                    <span key={tag} className="rounded-full px-3 py-1 text-xs" style={{ border: `1px solid ${color}30`, background: `${color}10`, color }}>{tag}</span>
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
                <div className="mb-4 mx-auto flex h-14 w-14 items-center justify-center rounded-2xl" style={{ background: `${color}12` }}>
                  <s.icon className="h-7 w-7" style={{ color }} />
                </div>
                <h3 className="mb-2 font-bold text-white">{s.title}</h3>
                <p className="text-sm leading-relaxed text-gray-400">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-20">
        <div className="mx-auto max-w-3xl rounded-3xl border p-12 text-center" style={{ borderColor: `${color}30`, background: `linear-gradient(135deg, ${color}10, ${color}05)` }}>
          <h2 className="mb-4 text-3xl font-black text-white">Adobe VIP Lisans Teklifi Alın</h2>
          <p className="mb-8 text-gray-400">Kurumunuza özel Adobe lisans paketi için uzman ekibimizle iletişime geçin.</p>
          <a href="/iletisim" className="inline-block rounded-xl px-10 py-4 text-lg font-bold text-white transition-all hover:shadow-lg" style={{ background: color }}>
            Bizimle İletişime Geçin
          </a>
        </div>
      </section>
      <Footer />
    </main>
  );
}
