import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ClipboardList, Globe, ShieldCheck, Timer, Wrench } from "lucide-react";

export const metadata = { title: "Referanslarimiz | AFN Teknoloji" };

const sectors = [
  { name: "Finans ve Bankacilik", count: "50+" },
  { name: "Saglik", count: "40+" },
  { name: "Uretim ve Sanayi", count: "80+" },
  { name: "Perakende ve E-Ticaret", count: "60+" },
  { name: "Kamu ve Belediye", count: "30+" },
  { name: "Egitim", count: "45+" },
  { name: "Lojistik", count: "35+" },
  { name: "Hizmet Sektoru", count: "100+" },
];

const selectedCustomers = [
  { name: "Academic Hospital", website: "https://www.academichospital.com.tr" },
  { name: "ADA Denizcilik", website: "https://www.ada-shipyard.com" },
  { name: "Adatech", website: "https://www.adatech.com.tr" },
  { name: "Akdeniz Entegre", website: "https://www.akdenizentegre.com.tr" },
  { name: "Alkim Petrokimya", website: "https://www.alkimpetrokimya.com" },
  { name: "Altur Otomotiv", website: "https://www.alturoto.com" },
  { name: "Anadolu Isuzu", website: "https://www.isuzu.com.tr" },
  { name: "ASELSAN Sivas", website: "https://www.aselsansivas.com" },
  { name: "Atlas Hastanesi", website: "https://www.atlashastanesi.com" },
  { name: "Aveks", website: "https://www.aveks.com" },
  { name: "AYTAV", website: "https://www.aytav.com.tr" },
  { name: "Bien Seramik", website: "https://www.bienseramik.com.tr" },
];

const caseStudies = [
  {
    title: "Uretim sektorunde felaket kurtarma kurulum projesi",
    challenge: "Kesinti riskini azaltmak ve RTO hedeflerini iyilestirmek",
    solution: "Veeam tabanli yedekleme ve ikincil lokasyon replikasyonu",
    result: "Kurtarma sureleri saatlerden dakikalara indirildi",
  },
  {
    title: "Finans kurumunda guvenlik mimarisi donusumu",
    challenge: "Firewall kurallarinda performans ve gorunurluk problemleri",
    solution: "Fortinet NGFW segmentasyonu ve merkezi log yonetimi",
    result: "Guvenlik olaylari daha erken tespit edilebilir hale geldi",
  },
  {
    title: "Cok lokasyonlu sirkette uzaktan erisim standardizasyonu",
    challenge: "Farkli VPN cozumleri ve daginik kimlik altyapisi",
    solution: "Merkezi kimlik yonetimi ve guvenli uzak erisim modeli",
    result: "Kullanici deneyimi ve operasyonel kontrol tek noktada toplandi",
  },
];

const processSteps = [
  { icon: ClipboardList, title: "Kesif", text: "Mevcut altyapi, riskler ve hedeflerin netlestirilmesi" },
  { icon: Wrench, title: "Tasarim ve Uygulama", text: "Mimari planlama, kurulum, gecis ve dokumantasyon" },
  { icon: ShieldCheck, title: "Guvenlik ve Uyum", text: "Politika, loglama, yedekleme ve surec kontrolleri" },
  { icon: Timer, title: "Surdurulebilir Destek", text: "SLA, ticket yonetimi ve surekli iyilestirme yaklasimi" },
];

export default function ReferanslarimizPage() {
  return (
    <main>
      <Header />
      <section className="min-h-screen bg-[#0A0E1A] pb-20 pt-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-16 text-center">
            <span className="text-sm font-semibold uppercase tracking-widest text-[#F5A623]">Musterilerimiz</span>
            <h1 className="mt-3 mb-4 text-4xl font-extrabold text-white">Referanslarimiz</h1>
            <p className="mx-auto max-w-3xl text-gray-400">
              500+ kurumsal musteri deneyimimizle altyapi, guvenlik, yedekleme ve operasyon surekliligi
              alanlarinda uzun vadeli is ortakliklari kuruyoruz.
            </p>
          </div>

          <div className="mb-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {sectors.map((sector) => (
              <div key={sector.name} className="gradient-border rounded-2xl p-6 text-center transition-all hover:border-[#F5A623]/40">
                <div className="mb-2 text-3xl font-black text-[#F5A623]">{sector.count}</div>
                <div className="text-sm font-medium text-gray-300">{sector.name}</div>
              </div>
            ))}
          </div>

          <div className="mb-16 rounded-3xl border border-white/10 bg-white/5 p-8 sm:p-10">
            <div className="mb-8 flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <h2 className="text-2xl font-bold text-white">Secili Musteriler</h2>
                <p className="mt-2 max-w-2xl text-sm text-gray-400">
                  Musteri listemizden, farkli sektorleri temsil eden one cikan kurumsal referanslari secili olarak paylasiyoruz.
                </p>
              </div>
              <div className="text-sm text-gray-500">Tam musteri portfoyumuz talep uzerine paylasilabilir.</div>
            </div>

            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {selectedCustomers.map((customer) => (
                <div key={customer.name} className="rounded-2xl border border-white/10 bg-[#0F1424] p-5">
                  <div className="mb-3 flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F5A623]/10">
                      <Globe className="h-5 w-5 text-[#F5A623]" />
                    </div>
                    <h3 className="text-base font-bold text-white">{customer.name}</h3>
                  </div>

                  <a
                    href={customer.website}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#F5A623] transition-colors hover:text-[#ffd08a]"
                  >
                    Web sitesini ziyaret et
                  </a>
                </div>
              ))}
            </div>
          </div>

          <div className="mb-16 grid gap-6 lg:grid-cols-3">
            {caseStudies.map((item) => (
              <div key={item.title} className="glass rounded-2xl border border-white/10 p-6">
                <h2 className="mb-3 text-lg font-bold text-white">{item.title}</h2>
                <p className="mb-2 text-sm text-gray-400">
                  <span className="font-semibold text-gray-300">Zorluk:</span> {item.challenge}
                </p>
                <p className="mb-2 text-sm text-gray-400">
                  <span className="font-semibold text-gray-300">Cozum:</span> {item.solution}
                </p>
                <p className="text-sm text-gray-400">
                  <span className="font-semibold text-gray-300">Sonuc:</span> {item.result}
                </p>
                <div className="mt-4 text-xs text-gray-500">Bazi proje detaylari kurumsal gizlilik nedeniyle ozetlenmistir.</div>
              </div>
            ))}
          </div>

          <div className="mb-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step) => (
              <div key={step.title} className="rounded-2xl border border-white/10 bg-white/5 p-6">
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-[#F5A623]/10">
                  <step.icon className="h-5 w-5 text-[#F5A623]" />
                </div>
                <h3 className="mb-2 text-base font-bold text-white">{step.title}</h3>
                <p className="text-sm text-gray-400">{step.text}</p>
              </div>
            ))}
          </div>

          <div className="glass rounded-2xl p-10 text-center">
            <h2 className="mb-3 text-2xl font-bold">Siz de referanslarimiz arasina katilin</h2>
            <p className="mx-auto mb-8 max-w-lg text-gray-400">
              Ihtiyaclarinizi birlikte netlestirelim, size ozel yol haritasi ve teklifimizi paylasalim.
            </p>
            <a
              href="/iletisim"
              className="inline-flex items-center gap-2 rounded-xl bg-[#F5A623] px-8 py-4 font-bold text-black transition-all hover:bg-[#e6951a]"
            >
              Iletisime gec
            </a>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
