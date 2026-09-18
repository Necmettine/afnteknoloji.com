import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Server, HardDrive, Monitor, Shield, CheckCircle, Wrench, HeadphonesIcon, ShoppingCart } from "lucide-react";

export const metadata = { title: "Dell Sunucu ve İş İstasyonu Çözümleri | AFN Teknoloji", description: "Dell PowerEdge sunucular, OptiPlex iş istasyonları, PowerStore depolama. Satış, kurulum ve destek hizmetleri." };

const color = "#007DB8";

const features = [
  { icon: Server, title: "PowerEdge Sunucular", desc: "Rack, tower ve blade sunucu seçenekleriyle kurumsal iş yüklerinizi güvenle taşıyın." },
  { icon: HardDrive, title: "PowerStore Depolama", desc: "All-flash ve hibrit depolama çözümleriyle veri yönetiminde maksimum performans." },
  { icon: Monitor, title: "OptiPlex & Precision", desc: "Kurumsal sınıf masaüstü ve iş istasyonları ile üretkenliğinizi artırın." },
  { icon: Shield, title: "Dell EMC Güvenlik", desc: "Entegre güvenlik özellikleri ve otomatik şifreleme ile verilerinizi koruyun." },
];

const products = [
  { name: "Dell PowerEdge Rack Sunucular (R serisi)", desc: "Kurumsal veri merkezleri için yüksek yoğunluklu, enerji verimli 1U-4U rack sunucular.", tags: ["R250", "R350", "R450", "R650", "R750"] },
  { name: "Dell PowerEdge Tower Sunucular (T serisi)", desc: "KOBİ ve şube ofisleri için sessiz, kompakt kule sunucu çözümleri.", tags: ["T150", "T350", "T550", "T650"] },
  { name: "Dell PowerStore Depolama", desc: "Yapay zeka destekli, ölçeklenebilir all-flash depolama. Yüksek IOPS ve düşük gecikme.", tags: ["PowerStore 500", "PowerStore 1000", "PowerStore 3000", "NVMe"] },
  { name: "Dell OptiPlex & Precision", desc: "Kurumsal sınıf masaüstü bilgisayarlar ve mühendislik iş istasyonları.", tags: ["OptiPlex 3000", "OptiPlex 5000", "Precision 3660", "Precision 5000"] },
  { name: "Dell Networking (PowerSwitch)", desc: "Veri merkezi ve kampüs ağları için yönetilebilir switch ve routing çözümleri.", tags: ["N2000", "N3000", "PowerSwitch", "SDN"] },
  { name: "Dell EMC Data Protection", desc: "PowerProtect yedekleme ve felaket kurtarma çözümleriyle iş sürekliliğini garantileyin.", tags: ["PowerProtect", "Avamar", "Data Domain", "Cyber Recovery"] },
];

const services = [
  { icon: ShoppingCart, title: "Lisans & Donanım Satışı", desc: "Dell resmi kanalı üzerinden rekabetçi fiyatlarla sunucu, depolama ve iş istasyonu tedariki." },
  { icon: Wrench, title: "Kurulum & Yapılandırma", desc: "Rack montajı, BIOS/IDRAC yapılandırması, RAID kurulumu, işletim sistemi yükleme." },
  { icon: HeadphonesIcon, title: "Teknik Destek", desc: "ProSupport entegrasyonu, uzaktan ve yerinde teknik destek, yedek parça yönetimi." },
];

export default function DellPage() {
  return (
    <main className="min-h-screen bg-[#0A0E1A]">
      <Header />
      <section className="relative overflow-hidden px-4 pt-32 pb-20">
        <div className="absolute inset-0" style={{ background: `radial-gradient(ellipse at top left, ${color}18 0%, transparent 60%)` }} />
        <div className="relative z-10 mx-auto max-w-5xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium" style={{ borderColor: `${color}40`, background: `${color}15`, color }}>
            <Server className="h-4 w-4" />
            Dell Yetkili Satış & Servis
          </div>
          <h1 className="mb-6 text-4xl font-black leading-tight text-white md:text-6xl">
            Dell ile <span style={{ color }}>Kurumsal Altyapı</span>
          </h1>
          <p className="mx-auto max-w-3xl text-xl leading-relaxed text-gray-400">
            AFN Teknoloji olarak Dell sunucu, depolama ve iş istasyonu ürünlerinde satış, kurulum ve teknik destek hizmetleri sunuyoruz.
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
          <h2 className="mb-12 text-center text-3xl font-bold text-white">Neden Dell?</h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {features.map((f) => (
              <div key={f.title} className="rounded-2xl border border-white/8 bg-white/3 p-6 transition-colors">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl" style={{ background: `${color}20` }}>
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
          <h2 className="mb-4 text-center text-3xl font-bold text-white">Dell Ürün Portföyü</h2>
          <p className="mb-12 text-center text-gray-400">Lisans ve donanım satışı, kurulum, yapılandırma ve teknik destek hizmetleri sunuyoruz.</p>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {products.map((p) => (
              <div key={p.name} className="group rounded-2xl border border-white/8 bg-white/3 p-6 transition-colors hover:border-opacity-40" style={{ transition: "border-color 0.2s" }}>
                <div className="mb-3 flex items-start gap-3">
                  <CheckCircle className="mt-0.5 h-5 w-5 flex-shrink-0" style={{ color }} />
                  <h3 className="font-bold text-white">{p.name}</h3>
                </div>
                <p className="mb-4 pl-8 text-sm leading-relaxed text-gray-400">{p.desc}</p>
                <div className="flex flex-wrap gap-2 pl-8">
                  {p.tags.map((tag) => (
                    <span key={tag} className="rounded-full px-3 py-1 text-xs" style={{ border: `1px solid ${color}30`, background: `${color}10`, color }}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-16">
        <div className="mx-auto max-w-5xl">
          <h2 className="mb-4 text-center text-3xl font-bold text-white">Hizmetlerimiz</h2>
          <p className="mb-12 text-center text-gray-400">Sadece satış değil; kurulum, devreye alma ve sonrası destek de sağlıyoruz.</p>
          <div className="grid gap-6 md:grid-cols-3">
            {services.map((s) => (
              <div key={s.title} className="rounded-2xl border border-white/8 bg-white/3 p-6 text-center">
                <div className="mb-4 mx-auto flex h-14 w-14 items-center justify-center rounded-2xl" style={{ background: `${color}15` }}>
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
        <div className="mx-auto max-w-3xl rounded-3xl border p-12 text-center" style={{ borderColor: `${color}30`, background: `linear-gradient(135deg, ${color}12, ${color}06)` }}>
          <h2 className="mb-4 text-3xl font-black text-white">Dell Çözümleri Hakkında Teklif Alın</h2>
          <p className="mb-8 text-gray-400">Uzman ekibimiz ihtiyaçlarınıza özel Dell altyapı planı hazırlasın.</p>
          <a href="/iletisim" className="inline-block rounded-xl px-10 py-4 text-lg font-bold text-white transition-all hover:shadow-lg" style={{ background: color }}>
            Bizimle İletişime Geçin
          </a>
        </div>
      </section>
      <Footer />
    </main>
  );
}
