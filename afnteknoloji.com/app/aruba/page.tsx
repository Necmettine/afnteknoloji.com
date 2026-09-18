import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Wifi, Network, Shield, Cloud, CheckCircle, Wrench, HeadphonesIcon, ShoppingCart } from "lucide-react";

export const metadata = { title: "Aruba Wireless ve Ağ Çözümleri | AFN Teknoloji", description: "HPE Aruba access point, switch, SD-WAN ve güvenlik çözümleri. Kurumsal wireless altyapısı." };

const color = "#FF8300";

const features = [
  { icon: Wifi, title: "Wi-Fi 6/6E Access Points", desc: "Yüksek kapasiteli, düşük gecikmeli Wi-Fi 6E erişim noktaları ile kusursuz wireless deneyimi." },
  { icon: Network, title: "CX Switch Serisi", desc: "Akıllı, programlanabilir ağ switchleri; AIOps destekli otomasyon ve görünürlük." },
  { icon: Cloud, title: "Aruba Central", desc: "Bulut tabanlı ağ yönetimi; tüm cihazları tek platformdan izleyin ve yönetin." },
  { icon: Shield, title: "SD-WAN & SASE", desc: "EdgeConnect SD-WAN ve Aruba SSE ile güvenli, performanslı WAN bağlantısı." },
];

const products = [
  { name: "Aruba AP Serisi (Wi-Fi 6/6E)", desc: "Indoor/outdoor access pointler; MU-MIMO, OFDMA ve dinamik segmentasyon.", tags: ["AP-515", "AP-535", "AP-655", "AP-577", "Wi-Fi 6E"] },
  { name: "Aruba Instant On", desc: "KOBİ ve şube ofisler için kolay kurulum, bulut yönetimli access point ve switch.", tags: ["AP11", "AP22", "AP25", "1930 Switch", "Instant On"] },
  { name: "Aruba CX Switch Serisi", desc: "Veri merkezi ve kampüs core/distribution için akıllı L3 switchler.", tags: ["CX 6300", "CX 6400", "CX 8360", "VSX", "EVPN-VXLAN"] },
  { name: "Aruba EdgeConnect SD-WAN", desc: "WAN optimizasyonu, uygulama bazlı yönlendirme ve merkezi orkestrasyon.", tags: ["EdgeConnect", "Orchestrator", "SD-WAN", "WAN-OP"] },
  { name: "Aruba Central (Cloud Management)", desc: "AI destekli ağ operasyonları; proaktif anomali tespiti ve otomatik iyileştirme.", tags: ["AIOps", "NetInsight", "Cloud Console", "RBAC"] },
  { name: "Aruba ClearPass (NAC)", desc: "Ağ erişim kontrolü, kimlik doğrulama ve politika yönetimi platformu.", tags: ["ClearPass", "NAC", "802.1X", "RADIUS", "Zero Trust"] },
];

const services = [
  { icon: ShoppingCart, title: "Donanım & Lisans Satışı", desc: "Aruba access point, switch ve yazılım lisanslarında rekabetçi fiyat teklifi." },
  { icon: Wrench, title: "Wireless Survey & Kurulum", desc: "RF site survey, access point konumlandırma, SSID ve güvenlik politikaları kurulumu." },
  { icon: HeadphonesIcon, title: "Aruba Teknik Destek", desc: "Aruba Central yönetimi, firmware güncellemeleri ve performans optimizasyonu." },
];

export default function ArubaPage() {
  return (
    <main className="min-h-screen bg-[#0A0E1A]">
      <Header />
      <section className="relative overflow-hidden px-4 pt-32 pb-20">
        <div className="absolute inset-0" style={{ background: `radial-gradient(ellipse at top left, ${color}18 0%, transparent 60%)` }} />
        <div className="relative z-10 mx-auto max-w-5xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium" style={{ borderColor: `${color}40`, background: `${color}15`, color }}>
            <Wifi className="h-4 w-4" />
            Aruba (HPE) Yetkili Satış & Servis
          </div>
          <h1 className="mb-6 text-4xl font-black leading-tight text-white md:text-6xl">
            Aruba ile <span style={{ color }}>Kurumsal Wireless</span>
          </h1>
          <p className="mx-auto max-w-3xl text-xl leading-relaxed text-gray-400">
            AFN Teknoloji olarak HPE Aruba access point, switch ve SD-WAN çözümlerinde satış, wireless site survey, kurulum ve teknik destek hizmetleri sunuyoruz.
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
          <h2 className="mb-12 text-center text-3xl font-bold text-white">Neden Aruba?</h2>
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
          <h2 className="mb-4 text-center text-3xl font-bold text-white">Aruba Ürün Portföyü</h2>
          <p className="mb-12 text-center text-gray-400">Donanım satışı, wireless survey, kurulum ve Aruba Central yönetim hizmetleri.</p>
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
          <h2 className="mb-4 text-3xl font-black text-white">Aruba Wireless Teklifi Alın</h2>
          <p className="mb-8 text-gray-400">Kurumunuzun wireless altyapısını planlamak için uzman ekibimizle iletişime geçin.</p>
          <a href="/iletisim" className="inline-block rounded-xl px-10 py-4 text-lg font-bold text-white transition-all hover:shadow-lg" style={{ background: color }}>
            Bizimle İletişime Geçin
          </a>
        </div>
      </section>
      <Footer />
    </main>
  );
}
