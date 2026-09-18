import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Server, Network, HardDrive, Cpu, CheckCircle, Wrench, HeadphonesIcon, ShoppingCart } from "lucide-react";

export const metadata = { title: "HPE Sunucu ve Ağ Çözümleri | AFN Teknoloji", description: "HPE ProLiant sunucular, Aruba networking, StoreEasy depolama. Satış, kurulum ve destek." };

const color = "#01A982";

const features = [
  { icon: Server, title: "ProLiant Sunucular", desc: "Gen10/Gen11 sunucular ile veri merkezinizi geleceğe hazırlayın. Yüksek güvenilirlik ve performans." },
  { icon: Network, title: "Aruba Networking", desc: "Kampüs ve veri merkezi ağları için akıllı, güvenli ağ altyapısı çözümleri." },
  { icon: HardDrive, title: "Nimble & MSA Depolama", desc: "Ölçeklenebilir SAN/NAS çözümleriyle kritik verilerinizi güvende tutun." },
  { icon: Cpu, title: "Synergy & Bladesystem", desc: "Composable infrastructure ile dinamik iş yükü yönetimi ve esneklik." },
];

const products = [
  { name: "HPE ProLiant DL Serisi (Rack)", desc: "Kurumsal veri merkezleri için 1U-4U yüksek performanslı rack sunucular.", tags: ["DL20", "DL360", "DL380", "DL560", "Gen11"] },
  { name: "HPE ProLiant ML Serisi (Tower)", desc: "Şube ofis ve KOBİ için kompakt, sessiz tower sunucu çözümleri.", tags: ["ML30", "ML110", "ML350"] },
  { name: "HPE Aruba Switch & Wireless", desc: "CX serisi akıllı switchler ve Wi-Fi 6/6E access pointler.", tags: ["Aruba CX", "2930F", "6300", "AP-505", "AP-635"] },
  { name: "HPE Nimble Storage & StoreEasy", desc: "All-flash ve hibrit depolama, InfoSight AI ile proaktif yönetim.", tags: ["Nimble AF", "Nimble HF", "StoreEasy 1000", "MSA"] },
  { name: "HPE GreenLake (As-a-Service)", desc: "Bulut deneyimini on-premise'e taşıyan esnek ödeme modeli.", tags: ["Compute", "Storage", "Networking", "Pay-per-use"] },
  { name: "HPE SimpliVity (HCI)", desc: "Hyper-converged infrastructure ile tüm altyapıyı tek platformda yönetin.", tags: ["Hyperconverged", "vSphere", "Nutanix", "HCI"] },
];

const services = [
  { icon: ShoppingCart, title: "Lisans & Donanım Satışı", desc: "HPE resmi kanalından rekabetçi fiyatlarla donanım ve yazılım lisans tedariki." },
  { icon: Wrench, title: "Kurulum & Devreye Alma", desc: "Rack entegrasyonu, iLO yapılandırması, clustering ve yük dengeleme kurulumu." },
  { icon: HeadphonesIcon, title: "HPE Pointnext Destek", desc: "Garanti yönetimi, firmware güncellemeleri, uzaktan ve yerinde teknik destek." },
];

export default function HpePage() {
  return (
    <main className="min-h-screen bg-[#0A0E1A]">
      <Header />
      <section className="relative overflow-hidden px-4 pt-32 pb-20">
        <div className="absolute inset-0" style={{ background: `radial-gradient(ellipse at top left, ${color}18 0%, transparent 60%)` }} />
        <div className="relative z-10 mx-auto max-w-5xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium" style={{ borderColor: `${color}40`, background: `${color}15`, color }}>
            <Server className="h-4 w-4" />
            HPE Yetkili Satış & Servis
          </div>
          <h1 className="mb-6 text-4xl font-black leading-tight text-white md:text-6xl">
            HPE ile <span style={{ color }}>Kurumsal Sunucu</span>
          </h1>
          <p className="mx-auto max-w-3xl text-xl leading-relaxed text-gray-400">
            AFN Teknoloji olarak HPE ProLiant sunucu, Aruba ağ ve depolama çözümlerinde satış, kurulum ve teknik destek hizmetleri sunuyoruz.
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
          <h2 className="mb-12 text-center text-3xl font-bold text-white">Neden HPE?</h2>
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
          <h2 className="mb-4 text-center text-3xl font-bold text-white">HPE Ürün Portföyü</h2>
          <p className="mb-12 text-center text-gray-400">Donanım satışı, kurulum ve Pointnext teknik destek hizmetleri sunuyoruz.</p>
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
          <h2 className="mb-4 text-3xl font-black text-white">HPE Çözümleri Hakkında Bilgi Alın</h2>
          <p className="mb-8 text-gray-400">Uzman ekibimiz ihtiyaçlarınıza özel HPE altyapı planı hazırlasın.</p>
          <a href="/iletisim" className="inline-block rounded-xl px-10 py-4 text-lg font-bold text-white transition-all hover:shadow-lg" style={{ background: color }}>
            Bizimle İletişime Geçin
          </a>
        </div>
      </section>
      <Footer />
    </main>
  );
}
