import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Shield, CheckCircle, Award, Server, Database, Cloud } from "lucide-react";

const features = [
  { icon: Shield, title: "Veri Koruması", desc: "Fiziksel, sanal ve bulut ortamlarda kesintisiz yedekleme ve kurtarma çözümleri." },
  { icon: Server, title: "Hızlı Kurtarma", desc: "SLA gereksinimlerinizi karşılamak için dakikalar içinde sistem kurtarma imkanı." },
  { icon: Database, title: "Yedekleme Yönetimi", desc: "Merkezi konsol ile tüm yedekleme altyapınızı tek noktadan yönetin." },
  { icon: Cloud, title: "Bulut Entegrasyonu", desc: "Azure, AWS ve diğer bulut platformlarıyla sorunsuz entegrasyon." },
];

const products = [
  {
    name: "Veeam Backup & Replication",
    desc: "Sanal, fiziksel ve bulut ortamlar için kapsamlı yedekleme, replikasyon ve kurtarma çözümü.",
    tags: ["VMware", "Hyper-V", "AWS", "Azure"],
  },
  {
    name: "Veeam ONE",
    desc: "BT altyapınızı gerçek zamanlı izleyin, raporlayın ve optimize edin.",
    tags: ["Monitoring", "Reporting", "Alerting"],
  },
  {
    name: "Veeam Backup for Microsoft 365",
    desc: "Exchange Online, SharePoint, OneDrive ve Teams verilerinizi koruyun.",
    tags: ["Exchange", "SharePoint", "Teams", "OneDrive"],
  },
  {
    name: "Veeam Backup for Nutanix AHV",
    desc: "Nutanix AHV sanallaştırma platformu için özel yedekleme çözümü.",
    tags: ["Nutanix", "AHV", "Enterprise"],
  },
];

export default function VeeamPage() {
  return (
    <main className="min-h-screen bg-[#0A0E1A]">
      <Header />
      <section className="relative overflow-hidden px-4 pt-32 pb-20">
        <div className="absolute inset-0 bg-gradient-to-br from-[#007DB8]/10 via-transparent to-transparent" />
        <div className="relative z-10 mx-auto max-w-5xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#007DB8]/30 bg-[#007DB8]/10 px-4 py-2 text-sm font-medium text-[#007DB8]">
            <Award className="h-4 w-4" />
            Veeam Silver Partner
          </div>
          <h1 className="mb-6 text-4xl font-black leading-tight text-white md:text-6xl">
            Veeam ile <span className="text-[#007DB8]">Veri Koruması</span>
          </h1>
          <p className="mx-auto max-w-3xl text-xl leading-relaxed text-gray-400">
            AFN Teknoloji olarak Veeam Silver Partner sıfatıyla kurumsal veri yedekleme, replikasyon ve felaket kurtarma çözümleri sunuyoruz.
          </p>
          <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
            <a href="/iletisim" className="rounded-xl bg-[#007DB8] px-8 py-4 font-bold text-white transition-all hover:bg-[#0066a0] hover:shadow-lg hover:shadow-[#007DB8]/30">
              Teklif Al
            </a>
            <a href="/cozumlerimiz/veri-yedekleme-cozumleri" className="rounded-xl border border-white/20 px-8 py-4 font-semibold text-white transition-all hover:bg-white/5">
              Yedekleme Çözümleri
            </a>
          </div>
        </div>
      </section>

      <section className="px-4 py-12">
        <div className="mx-auto max-w-4xl">
          <div className="flex flex-col items-center gap-6 rounded-2xl border border-[#007DB8]/20 bg-gradient-to-r from-[#007DB8]/10 to-[#007DB8]/5 p-8 md:flex-row">
            <div className="flex h-20 w-20 flex-shrink-0 items-center justify-center rounded-2xl bg-[#007DB8]/20">
              <Award className="h-10 w-10 text-[#007DB8]" />
            </div>
            <div>
              <h2 className="mb-2 text-2xl font-bold text-white">Veeam Silver Partner Statüsü</h2>
              <p className="text-gray-400">
                AFN Teknoloji, Veeam&apos;in resmi Silver Partner programına dahildir. Bu statü; teknik yetkinlik, satış uzmanlığı ve müşteri memnuniyeti kriterlerinde güçlü performansın göstergesidir.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 py-16">
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-12 text-center text-3xl font-bold text-white">Neden Veeam?</h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {features.map((f) => (
              <div key={f.title} className="rounded-2xl border border-white/8 bg-white/3 p-6 transition-colors hover:border-[#007DB8]/40">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#007DB8]/15">
                  <f.icon className="h-6 w-6 text-[#007DB8]" />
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
          <h2 className="mb-4 text-center text-3xl font-bold text-white">Veeam Ürün Portföyü</h2>
          <p className="mb-12 text-center text-gray-400">Lisans satışı, kurulum, yapılandırma ve teknik destek hizmetleri sunuyoruz.</p>
          <div className="grid gap-6 md:grid-cols-2">
            {products.map((p) => (
              <div key={p.name} className="group rounded-2xl border border-white/8 bg-white/3 p-6 transition-colors hover:border-[#007DB8]/30">
                <div className="mb-3 flex items-start gap-3">
                  <CheckCircle className="mt-0.5 h-5 w-5 flex-shrink-0 text-[#007DB8]" />
                  <h3 className="text-lg font-bold text-white transition-colors group-hover:text-[#007DB8]">{p.name}</h3>
                </div>
                <p className="mb-4 pl-8 text-sm leading-relaxed text-gray-400">{p.desc}</p>
                <div className="flex flex-wrap gap-2 pl-8">
                  {p.tags.map((tag) => (
                    <span key={tag} className="rounded-full border border-[#007DB8]/20 bg-[#007DB8]/10 px-3 py-1 text-xs text-[#007DB8]">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-20">
        <div className="mx-auto max-w-3xl rounded-3xl border border-[#007DB8]/20 bg-gradient-to-r from-[#007DB8]/10 to-[#007DB8]/5 p-12 text-center">
          <h2 className="mb-4 text-3xl font-black text-white">Veeam Çözümleri Hakkında Bilgi Alın</h2>
          <p className="mb-8 text-gray-400">Uzman ekibimiz ihtiyaçlarınıza en uygun Veeam lisans ve uygulama planını oluştursun.</p>
          <a href="/iletisim" className="inline-block rounded-xl bg-[#007DB8] px-10 py-4 text-lg font-bold text-white transition-all hover:bg-[#0066a0] hover:shadow-lg hover:shadow-[#007DB8]/30">
            Bizimle İletişime Geçin
          </a>
        </div>
      </section>

      <Footer />
    </main>
  );
}
