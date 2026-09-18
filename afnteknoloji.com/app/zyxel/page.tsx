import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Network, Shield, Wifi, Router, CheckCircle, Wrench, HeadphonesIcon, ShoppingCart } from "lucide-react";

export const metadata = { title: "Zyxel Ağ ve Güvenlik Çözümleri | AFN Teknoloji", description: "Zyxel switch, access point, güvenlik duvarı ve VPN çözümleri. Kurumsal ağ altyapısı satış ve destek." };

const color = "#E30613";

const features = [
  { icon: Network, title: "Yönetilebilir Switchler", desc: "GS/XGS serisi L2/L3 switchler; PoE+, 10G uplink ve VLAN yönetimi." },
  { icon: Shield, title: "ATP/USG Güvenlik Duvarı", desc: "Gelişmiş tehdit koruması, SSL denetimi ve entegre VPN özellikli UTM." },
  { icon: Wifi, title: "NWA/WAX Access Points", desc: "Wi-Fi 6/6E destekli access pointler; bulut veya on-premise yönetim." },
  { icon: Router, title: "VPN & SD-WAN", desc: "IPSec/SSL VPN ve SD-WAN ile şubeler arası güvenli bağlantı." },
];

const products = [
  { name: "Zyxel XGS Serisi Yönetilebilir Switch", desc: "L2/L3 10G switchler; Web GUI, SNMP yönetimi ve PoE++ desteği.", tags: ["XGS1930", "XGS2220", "XGS3600", "10G", "PoE++"] },
  { name: "Zyxel ATP Güvenlik Duvarı", desc: "AI Cloud Threat Intelligence ile gelişmiş tehdit koruması ve UTM özellikleri.", tags: ["ATP100", "ATP200", "ATP500", "ATP800", "Sandbox"] },
  { name: "Zyxel USG FLEX Serisi", desc: "KOBİ ve kurumsal kullanım için unified security gateway; VPN, IPS, uygulama kontrolü.", tags: ["USG20W", "USG100", "USG500", "USG1000", "VPN"] },
  { name: "Zyxel WAX Serisi Access Point", desc: "Wi-Fi 6/6E, tri-band ve smart antenna teknolojisiyle yüksek kapasiteli wireless.", tags: ["WAX510D", "WAX630S", "WAX640S", "Wi-Fi 6E", "NebulaFlex"] },
  { name: "Zyxel Nebula Cloud Yönetim", desc: "Tüm Zyxel cihazlarını tek bulut platformundan yönetin; zero-touch provisioning.", tags: ["Nebula", "Cloud", "Zero-Touch", "MSP", "Monitoring"] },
  { name: "Zyxel LTE & 5G Router", desc: "4G/LTE ve 5G NR destekli endüstriyel router ve CPE cihazlar.", tags: ["LTE5366", "NR7302", "5G", "LTE", "Failover"] },
];

const services = [
  { icon: ShoppingCart, title: "Donanım Satışı", desc: "Zyxel switch, access point, firewall ve router ürünlerinde rekabetçi fiyat teklifi." },
  { icon: Wrench, title: "Kurulum & Yapılandırma", desc: "Ağ tasarımı, VLAN yapılandırması, wireless planlama ve güvenlik politikaları." },
  { icon: HeadphonesIcon, title: "Teknik Destek", desc: "Arıza müdahalesi, firmware güncellemeleri ve uzaktan teknik destek hizmetleri." },
];

export default function ZyxelPage() {
  return (
    <main className="min-h-screen bg-[#0A0E1A]">
      <Header />
      <section className="relative overflow-hidden px-4 pt-32 pb-20">
        <div className="absolute inset-0" style={{ background: `radial-gradient(ellipse at top left, ${color}18 0%, transparent 60%)` }} />
        <div className="relative z-10 mx-auto max-w-5xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium" style={{ borderColor: `${color}40`, background: `${color}15`, color }}>
            <Network className="h-4 w-4" />
            Zyxel Yetkili Satış & Servis
          </div>
          <h1 className="mb-6 text-4xl font-black leading-tight text-white md:text-6xl">
            Zyxel ile <span style={{ color }}>Ağ Altyapısı</span>
          </h1>
          <p className="mx-auto max-w-3xl text-xl leading-relaxed text-gray-400">
            AFN Teknoloji olarak Zyxel switch, access point, güvenlik duvarı ve VPN çözümlerinde satış, kurulum ve teknik destek hizmetleri sunuyoruz.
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
          <h2 className="mb-12 text-center text-3xl font-bold text-white">Neden Zyxel?</h2>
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
          <h2 className="mb-4 text-center text-3xl font-bold text-white">Zyxel Ürün Portföyü</h2>
          <p className="mb-12 text-center text-gray-400">Donanım satışı, kurulum ve teknik destek hizmetleri sunuyoruz.</p>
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
          <h2 className="mb-4 text-3xl font-black text-white">Zyxel Çözümleri İçin Teklif Alın</h2>
          <p className="mb-8 text-gray-400">Ağ altyapınızı optimize etmek için uzman ekibimizle iletişime geçin.</p>
          <a href="/iletisim" className="inline-block rounded-xl px-10 py-4 text-lg font-bold text-white transition-all hover:shadow-lg" style={{ background: color }}>
            Bizimle İletişime Geçin
          </a>
        </div>
      </section>
      <Footer />
    </main>
  );
}
