import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Eye, Brain, Shield, AlertTriangle, BarChart3, Zap, Network, FileText, CheckCircle, HeadphonesIcon, Wrench, ShoppingCart } from "lucide-react";

export const metadata = {
  title: "Shamashai — AI Destekli IT İzleme ve SIEM | AFN Teknoloji",
  description: "Shamashai, tüm BT altyapınızı tek panoda izleyen, AI ile sadece kritik olayları öne çıkaran Türkiye geliştirmeli SIEM platformudur. Splunk fiyatının onda biri.",
};

const color = "#B5895A";
const accent = "#F4C430";

const features = [
  { icon: Eye, title: "Tek Panoda Tüm Altyapı", desc: "Fortinet, Active Directory, vCenter, Veeam, NAC, AP, 5651 cihazı, SAN, EDR — 100+ marka tek ekranda." },
  { icon: Brain, title: "AI Destekli Türkçe Rapor", desc: "Milyonlarca logdan günde sadece kritik alarmlar. OpenAI / Anthropic entegrasyonu ile Türkçe yönetici özeti." },
  { icon: AlertTriangle, title: "Ransomware Hazırlık Skoru", desc: "MITRE ATT&CK eşleştirmesi — LockBit, Conti, BlackCat gibi 8+ tehdit aktörüyle korelasyon analizi." },
  { icon: Shield, title: "KVKK & 5651 Uyumlu", desc: "Türkiye'de barındırma, on-prem opsiyon. KVKK, ISO 27001 uyumluluk raporları otomatik üretilir." },
  { icon: Zap, title: "AfnRiskScan Entegrasyonu", desc: "\"Bu sunucuda CVE var ve şu an ona saldırıyorlar\" — zafiyet × olay korelasyonu." },
  { icon: Network, title: "Her Kanaldan Bildirim", desc: "WhatsApp, SMS, e-posta, Teams, mobil push, webhook. Gece 03:00 alarmını sabah 09:00'da görmezsiniz." },
];

const screenshots = [
  { src: "/screenshots/shamashai/01-control-center.png", title: "Control Center", desc: "Login sonrası açılan ana pano — tüm kritik metrikler ve aksiyon kuyruğu tek bakışta." },
  { src: "/screenshots/shamashai/02-topology.png", title: "Ağ Topolojisi", desc: "Canlı ağ haritası — cihazlar, bağlantılar ve risk durumları görsel olarak izlenir." },
  { src: "/screenshots/shamashai/04-events.png", title: "Olay Akışı", desc: "Milyonlarca logdan süzülen, OCSF şemasına normalize edilmiş olay listesi." },
  { src: "/screenshots/shamashai/05-incidents.png", title: "Olaylar & İncelemeler", desc: "AI tarafından gruplandırılmış, önceliklendirilmiş güvenlik olayları ve soruşturma akışı." },
  { src: "/screenshots/shamashai/10-soar.png", title: "SOAR — Otomatik Müdahale", desc: "Firewall block, karantina, hesap kilitleme — tek tıkla veya otomatik aksiyon." },
  { src: "/screenshots/shamashai/08-compliance.png", title: "Uyumluluk Raporu", desc: "KVKK Madde 12, ISO 27001, 5651 denetim raporları otomatik oluşturulur." },
];

const pilot = [
  { fase: "Discovery", sure: "2 hafta", ucret: "Ücretsiz", detay: "Envanter çıkarma, ihtiyaç analizi, kapsam sözleşmesi" },
  { fase: "MVP Kurulum", sure: "8 hafta", ucret: "Ücretsiz", detay: "3-5 öncelikli kaynağa bağlanma, pano canlı, kalibrasyon" },
  { fase: "Devamlı Pilot", sure: "4 ay", ucret: "Ücretsiz", detay: "Günlük kullanım, false positive ayarı, yeni connector" },
  { fase: "1. Yıl Ticari", sure: "12 ay", ucret: "%50 İndirim", detay: "Standart hizmet, indirimli sözleşme" },
];

const services = [
  { icon: ShoppingCart, title: "Lisans & Kurulum", desc: "Shamashai pilot programına dahil olun, 6 ay ücretsiz kullanım başlatın." },
  { icon: Wrench, title: "Entegrasyon Desteği", desc: "Mevcut altyapınıza bağlantı kurulumu, connector yapılandırması ve kalibrasyonu." },
  { icon: HeadphonesIcon, title: "7/24 İzleme Desteği", desc: "Alarm yönetimi, false positive ayarı ve sürekli iyileştirme hizmeti." },
];

export default function ShamasHaiPage() {
  return (
    <main className="min-h-screen bg-[#0A0E1A]">
      <Header />

      {/* Hero */}
      <section className="relative overflow-hidden px-4 pt-32 pb-20">
        <div className="absolute inset-0" style={{ background: `radial-gradient(ellipse at top left, ${color}15 0%, transparent 60%)` }} />
        <div className="absolute inset-0" style={{ background: `radial-gradient(ellipse at bottom right, ${accent}08 0%, transparent 60%)` }} />
        <div className="relative z-10 mx-auto max-w-5xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium" style={{ borderColor: `${color}40`, background: `${color}12`, color }}>
            <Eye className="h-4 w-4" />
            AFN Teknoloji Geliştirmesi — Türkiye&apos;de Barındırılıyor
          </div>
          <h1 className="mb-4 text-5xl font-black leading-tight text-white md:text-7xl">
            Shamash<span style={{ color: accent }}>AI</span>
          </h1>
          <p className="mb-4 text-xl font-semibold" style={{ color }}>
            Her şeyi gören. Sadece yargıya değer olanı söyleyen.
          </p>
          <p className="mx-auto max-w-3xl text-lg leading-relaxed text-gray-400">
            Tüm BT altyapınızı tek panoda izleyen, milyonlarca logdan sadece kritik olayları öne çıkaran
            AI destekli SIEM platformu. Splunk kurulumu aylar alır, faturası 6 haneli rakamlardadır.
            Shamashai günler içinde devreye girer.
          </p>
          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4 max-w-2xl mx-auto mb-10">
            {[
              { val: "100+", lbl: "Desteklenen Marka" },
              { val: "6 Ay", lbl: "Ücretsiz Pilot" },
              { val: "~5", lbl: "Günlük Alarm" },
              { val: "10x", lbl: "Splunk&apos;dan Ucuz" },
            ].map((s) => (
              <div key={s.lbl} className="rounded-xl border border-white/8 bg-white/3 p-4 text-center">
                <div className="text-2xl font-black" style={{ color: accent }}>{s.val}</div>
                <div className="text-xs text-gray-400 mt-1">{s.lbl}</div>
              </div>
            ))}
          </div>
          <div className="flex flex-col justify-center gap-4 sm:flex-row">
            <a href="/iletisim" className="rounded-xl px-8 py-4 font-bold text-white transition-all hover:shadow-lg" style={{ background: color }}>
              Pilot Programa Başvur
            </a>
            <a href="https://shamashai.com.tr" target="_blank" rel="noopener noreferrer" className="rounded-xl border border-white/20 px-8 py-4 font-semibold text-white transition-all hover:bg-white/5">
              Ürün Sitesine Git →
            </a>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="px-4 py-16">
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-4 text-center text-3xl font-bold text-white">Neden Shamashai?</h2>
          <p className="mb-12 text-center text-gray-400">Modern bir BT ortamında 30–100 farklı sistem her gün milyonlarca log üretir. Shamashai bunları filtreler.</p>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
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

      {/* Screenshots */}
      <section className="px-4 py-16 bg-white/2">
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-4 text-center text-3xl font-bold text-white">Ekran Görüntüleri</h2>
          <p className="mb-12 text-center text-gray-400">Gerçek ürün arayüzünden alınmıştır.</p>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {screenshots.map((s) => (
              <div key={s.title} className="rounded-2xl border border-white/8 overflow-hidden group">
                <div className="overflow-hidden bg-[#0E1A2B]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={s.src} alt={s.title} className="w-full object-cover transition-transform group-hover:scale-105" loading="lazy" />
                </div>
                <div className="p-4">
                  <div className="font-semibold text-white mb-1">{s.title}</div>
                  <p className="text-xs leading-relaxed text-gray-400">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pilot Program */}
      <section className="px-4 py-16">
        <div className="mx-auto max-w-5xl">
          <h2 className="mb-4 text-center text-3xl font-bold text-white">Pilot Program</h2>
          <p className="mb-12 text-center text-gray-400">Toplam 6 ay ücretsiz — taahhütsüz, iptali kolay.</p>
          <div className="overflow-hidden rounded-2xl border border-white/8">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/8" style={{ background: `${color}15` }}>
                  <th className="p-4 text-left font-semibold text-white">Faz</th>
                  <th className="p-4 text-left font-semibold text-white">Süre</th>
                  <th className="p-4 text-left font-semibold text-white">Ücret</th>
                  <th className="p-4 text-left font-semibold text-white hidden md:table-cell">Ne yapılır</th>
                </tr>
              </thead>
              <tbody>
                {pilot.map((p, i) => (
                  <tr key={p.fase} className={`border-b border-white/5 ${i % 2 === 0 ? "bg-white/2" : ""}`}>
                    <td className="p-4 font-medium text-white">{p.fase}</td>
                    <td className="p-4 text-gray-400">{p.sure}</td>
                    <td className="p-4">
                      <span className="rounded-full px-3 py-1 text-xs font-semibold" style={{ background: p.ucret === "Ücretsiz" ? "#22c55e20" : `${color}20`, color: p.ucret === "Ücretsiz" ? "#22c55e" : accent }}>
                        {p.ucret}
                      </span>
                    </td>
                    <td className="p-4 text-gray-400 hidden md:table-cell">{p.detay}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="px-4 py-16">
        <div className="mx-auto max-w-5xl">
          <h2 className="mb-4 text-center text-3xl font-bold text-white">AFN Teknoloji ile Shamashai</h2>
          <p className="mb-12 text-center text-gray-400">25 yıllık BT altyapı tecrübemiz, Shamashai&apos;ın gücüyle birleşiyor.</p>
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

      {/* CTA */}
      <section className="px-4 py-20">
        <div className="mx-auto max-w-3xl rounded-3xl border p-12 text-center" style={{ borderColor: `${color}30`, background: `linear-gradient(135deg, ${color}12, ${color}06)` }}>
          <div className="mb-4 text-4xl">🌞</div>
          <h2 className="mb-4 text-3xl font-black text-white">Shamashai Pilot&apos;a Başvurun</h2>
          <p className="mb-8 text-gray-400">6 ay ücretsiz, taahhütsüz. BT altyapınızı ilk kez gerçekten göreceksiniz.</p>
          <a href="/iletisim" className="inline-block rounded-xl px-10 py-4 text-lg font-bold text-white transition-all hover:shadow-lg" style={{ background: color }}>
            Bizimle İletişime Geçin
          </a>
        </div>
      </section>

      <Footer />
    </main>
  );
}
