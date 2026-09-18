import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Shield, Lock, Mail, Eye, CheckCircle, Wrench, HeadphonesIcon, ShoppingCart } from "lucide-react";

export const metadata = { title: "Sophos Güvenlik Çözümleri | AFN Teknoloji", description: "Sophos endpoint, firewall, email ve XDR güvenlik çözümleri. Satış, kurulum ve teknik destek." };

const color = "#0080C9";

const features = [
  { icon: Shield, title: "Intercept X Endpoint", desc: "Yapay zeka destekli endpoint koruma; ransomware, exploit ve sıfır-gün tehditlerine karşı." },
  { icon: Lock, title: "XGS Firewall", desc: "Next-gen firewall ile derin paket inceleme, SSL denetimi ve uygulama kontrolü." },
  { icon: Mail, title: "Email Security", desc: "Gelişmiş spam, phishing ve malware filtresi ile kurumsal e-posta güvenliği." },
  { icon: Eye, title: "MDR & XDR", desc: "7/24 Sophos MDR servisi ve genişletilmiş tehdit tespiti ile proaktif savunma." },
];

const products = [
  { name: "Sophos Intercept X Advanced", desc: "AI tabanlı endpoint; deep learning, anti-exploit, ransomware rollback özellikli.", tags: ["Endpoint", "Deep Learning", "EDR", "Anti-Ransomware"] },
  { name: "Sophos XGS Firewall Serisi", desc: "Xstream SSL denetimi, tehdit hızlanma ve otomatik yanıt özellikli NGFW.", tags: ["XGS 87", "XGS 136", "XGS 4500", "NGFW", "IPS"] },
  { name: "Sophos Central", desc: "Tüm Sophos ürünlerini tek bulut konsoludan yönetin; politika, alert ve raporlama.", tags: ["Cloud Console", "Unified Management", "SIEM", "API"] },
  { name: "Sophos Email Advanced", desc: "Gelişmiş tehdit koruması, sandbox analizi ve şifreli e-posta gönderimi.", tags: ["Anti-Phishing", "Sandboxing", "DLP", "Encryption"] },
  { name: "Sophos MDR (Managed Detection & Response)", desc: "7/24 uzman analist ekibi tarafından tehdit avı ve müdahale hizmeti.", tags: ["MDR", "Threat Hunting", "Incident Response", "SOC"] },
  { name: "Sophos ZTNA & SD-WAN", desc: "Sıfır güven ağ erişimi ve bulut tabanlı SD-WAN ile güvenli uzak çalışma.", tags: ["ZTNA", "Zero Trust", "SD-WAN", "Remote Access"] },
];

const services = [
  { icon: ShoppingCart, title: "Lisans Satışı", desc: "Sophos yetkili satış kanalı üzerinden endpoint, firewall ve email lisansları." },
  { icon: Wrench, title: "Kurulum & Politika Yapılandırması", desc: "Firewall kuralları, endpoint politikaları, e-posta filtreleri kurulum ve devreye alma." },
  { icon: HeadphonesIcon, title: "Güvenlik Desteği", desc: "İhlal sonrası analiz, log inceleme ve güvenlik optimizasyonu hizmetleri." },
];

export default function SophosPage() {
  return (
    <main className="min-h-screen bg-[#0A0E1A]">
      <Header />
      <section className="relative overflow-hidden px-4 pt-32 pb-20">
        <div className="absolute inset-0" style={{ background: `radial-gradient(ellipse at top left, ${color}18 0%, transparent 60%)` }} />
        <div className="relative z-10 mx-auto max-w-5xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium" style={{ borderColor: `${color}40`, background: `${color}15`, color }}>
            <Shield className="h-4 w-4" />
            Sophos Yetkili Satış & Servis
          </div>
          <h1 className="mb-6 text-4xl font-black leading-tight text-white md:text-6xl">
            Sophos ile <span style={{ color }}>Siber Güvenlik</span>
          </h1>
          <p className="mx-auto max-w-3xl text-xl leading-relaxed text-gray-400">
            AFN Teknoloji olarak Sophos endpoint, firewall ve e-posta güvenlik çözümlerinde satış, kurulum ve teknik destek hizmetleri sunuyoruz.
          </p>
          <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
            <a href="/iletisim" className="rounded-xl px-8 py-4 font-bold text-white transition-all hover:shadow-lg" style={{ background: color }}>
              Teklif Al
            </a>
            <a href="/guvenlik-yazilimlari" className="rounded-xl border border-white/20 px-8 py-4 font-semibold text-white transition-all hover:bg-white/5">
              Güvenlik Yazılımları
            </a>
          </div>
        </div>
      </section>

      <section className="px-4 py-16">
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-12 text-center text-3xl font-bold text-white">Neden Sophos?</h2>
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
          <h2 className="mb-4 text-center text-3xl font-bold text-white">Sophos Ürün Portföyü</h2>
          <p className="mb-12 text-center text-gray-400">Lisans satışı, kurulum, yapılandırma ve güvenlik destek hizmetleri.</p>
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
          <h2 className="mb-4 text-3xl font-black text-white">Sophos Güvenlik Teklifi Alın</h2>
          <p className="mb-8 text-gray-400">Kurumunuzu siber tehditlere karşı korumak için uzman ekibimizle iletişime geçin.</p>
          <a href="/iletisim" className="inline-block rounded-xl px-10 py-4 text-lg font-bold text-white transition-all hover:shadow-lg" style={{ background: color }}>
            Bizimle İletişime Geçin
          </a>
        </div>
      </section>
      <Footer />
    </main>
  );
}
