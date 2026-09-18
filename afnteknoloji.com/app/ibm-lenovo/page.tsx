import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Server, Monitor, HardDrive, Cpu, CheckCircle, Wrench, HeadphonesIcon, ShoppingCart } from "lucide-react";

export const metadata = { title: "IBM & Lenovo Sunucu ve İş İstasyonu Çözümleri | AFN Teknoloji", description: "IBM Power sunucular, Lenovo ThinkSystem ve ThinkStation çözümleri. Satış, kurulum ve destek." };

const color = "#CC0000";

const features = [
  { icon: Server, title: "Lenovo ThinkSystem Sunucular", desc: "Rack ve tower sunucularla kurumsal iş yüklerinizi ölçeklenebilir biçimde taşıyın." },
  { icon: Monitor, title: "ThinkPad & ThinkStation", desc: "Kurumsal laptoplar ve mühendislik iş istasyonları; güvenilirlik ve performans bir arada." },
  { icon: HardDrive, title: "IBM Storage & FlashSystem", desc: "AI destekli depolama; düşük gecikme, yüksek IOPS ve entegre şifreleme." },
  { icon: Cpu, title: "IBM Power Sistemleri", desc: "RISC tabanlı Power10 sunucularla kritik kurumsal uygulamalar ve SAP workloadları." },
];

const products = [
  { name: "Lenovo ThinkSystem Rack (SR serisi)", desc: "SR630/SR650 V3 rack sunucular; Intel Xeon veya AMD EPYC, yüksek yoğunluklu iş yükleri.", tags: ["SR250 V3", "SR630 V3", "SR650 V3", "SR860 V3", "Xeon / EPYC"] },
  { name: "Lenovo ThinkSystem Tower (ST serisi)", desc: "Şube ofis ve KOBİ için kompakt tower sunucu; güvenilir ve sessiz çalışma.", tags: ["ST250 V3", "ST650 V3"] },
  { name: "Lenovo ThinkStation İş İstasyonları", desc: "P-serisi ve S-serisi iş istasyonları; NVIDIA RTX, ISV sertifikalı, tasarım/mühendislik.", tags: ["P3 Tower", "P5", "P7", "P360 Ultra", "RTX A serisi"] },
  { name: "Lenovo ThinkPad Kurumsal Laptop", desc: "MIL-STD-810H sertifikalı, TPM 2.0 güvenlik çipli kurumsal iş laptopları.", tags: ["ThinkPad X1", "ThinkPad T serisi", "ThinkPad E serisi", "vPro"] },
  { name: "IBM FlashSystem & Spectrum Virtualize", desc: "NVMe tabanlı all-flash depolama; veri azaltma, şifreleme ve çoklu bulut desteği.", tags: ["FlashSystem 5000", "FlashSystem 7200", "SAN Volume Controller"] },
  { name: "IBM Power10 Sunucular", desc: "SAP HANA, Oracle DB ve kritik iş uygulamaları için RISC tabanlı güvenilir sunucular.", tags: ["Power S1014", "Power S1022", "Power S1024", "AIX", "IBM i"] },
];

const services = [
  { icon: ShoppingCart, title: "Donanım & Lisans Satışı", desc: "IBM ve Lenovo resmi kanalları üzerinden rekabetçi fiyatlarla donanım ve yazılım tedariki." },
  { icon: Wrench, title: "Kurulum & Devreye Alma", desc: "Rack entegrasyonu, XClarity yapılandırması, hypervisor kurulumu ve storage konfigürasyonu." },
  { icon: HeadphonesIcon, title: "Teknik Destek & Garanti", desc: "IBM ve Lenovo servis yönetimi, parça değişimi, uzaktan ve yerinde teknik destek." },
];

export default function IbmLenovoPage() {
  return (
    <main className="min-h-screen bg-[#0A0E1A]">
      <Header />
      <section className="relative overflow-hidden px-4 pt-32 pb-20">
        <div className="absolute inset-0" style={{ background: `radial-gradient(ellipse at top left, ${color}18 0%, transparent 60%)` }} />
        <div className="relative z-10 mx-auto max-w-5xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium" style={{ borderColor: `${color}40`, background: `${color}15`, color }}>
            <Server className="h-4 w-4" />
            IBM & Lenovo Yetkili Satış & Servis
          </div>
          <h1 className="mb-6 text-4xl font-black leading-tight text-white md:text-6xl">
            IBM & Lenovo ile <span style={{ color }}>Kurumsal Sistem</span>
          </h1>
          <p className="mx-auto max-w-3xl text-xl leading-relaxed text-gray-400">
            AFN Teknoloji olarak Lenovo ThinkSystem sunucu, ThinkStation iş istasyonu ve IBM depolama/Power sistemlerinde satış, kurulum ve destek sunuyoruz.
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
          <h2 className="mb-12 text-center text-3xl font-bold text-white">Neden IBM & Lenovo?</h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {features.map((f) => (
              <div key={f.title} className="rounded-2xl border border-white/8 bg-white/3 p-6">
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
          <h2 className="mb-4 text-center text-3xl font-bold text-white">IBM & Lenovo Ürün Portföyü</h2>
          <p className="mb-12 text-center text-gray-400">Donanım satışı, kurulum, devreye alma ve teknik destek hizmetleri sunuyoruz.</p>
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
          <h2 className="mb-4 text-3xl font-black text-white">IBM & Lenovo Teklifi Alın</h2>
          <p className="mb-8 text-gray-400">Sunucu, iş istasyonu veya depolama ihtiyaçlarınız için uzman ekibimizle iletişime geçin.</p>
          <a href="/iletisim" className="inline-block rounded-xl px-10 py-4 text-lg font-bold text-white transition-all hover:shadow-lg" style={{ background: color }}>
            Bizimle İletişime Geçin
          </a>
        </div>
      </section>
      <Footer />
    </main>
  );
}
