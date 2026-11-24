import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ClipboardList, Globe, ShieldCheck, Timer, Wrench } from "lucide-react";
import { kvGet } from "@/lib/redis";
import type { Referans } from "@/app/api/referanslar/route";

export const metadata = { title: "Referanslarımız | AFN Teknoloji" };
export const revalidate = 3600; // saatte bir yenile

const sectors = [
  { name: "Finans ve Bankacılık", count: "50+" },
  { name: "Sağlık", count: "40+" },
  { name: "Üretim ve Sanayi", count: "80+" },
  { name: "Perakende ve E-ticaret", count: "60+" },
  { name: "Kamu ve Belediye", count: "30+" },
  { name: "Eğitim", count: "45+" },
  { name: "Lojistik", count: "35+" },
  { name: "Hizmet Sektörü", count: "100+" },
];

const fallbackCustomers: Referans[] = [
  { name: "Academic Hospital", website: "https://www.academichospital.com.tr" },
  { name: "ACK Dış Ticaret" },
  { name: "ACK Lighting" },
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
  { name: "Lumover" },
  { name: "MarkaTekno" },
];

const caseStudies = [
  {
    title: "Üretim sektöründe felaket kurtarma kurulum projesi",
    challenge: "Kesinti riskini azaltmak ve RTO hedeflerini düşürmek",
    solution: "Veeam tabanlı yedekleme ve ikincil lokasyon replikasyonu",
    result: "Kurtarma süreleri saatlerden dakikalara indirildi",
  },
  {
    title: "Finans kurumunda güvenlik mimarisi dönüşümü",
    challenge: "Firewall kurallarında performans ve görünürlük problemleri",
    solution: "Fortinet NGFW segmentasyonu ve merkezi log yönetimi",
    result: "Güvenlik olayları daha erken tespit edilebilir hale geldi",
  },
  {
    title: "Çok lokasyonlu şirkette uzaktan erişim standardizasyonu",
    challenge: "Farklı VPN çözümleri ve dağınık kimlik altyapısı",
    solution: "Merkezi kimlik yönetimi ve güvenli uzak erişim modeli",
    result: "Kullanıcı deneyimi ve operasyonel kontrol tek noktada toplandı",
  },
];

const processSteps = [
  { icon: ClipboardList, title: "Keşif", text: "Mevcut altyapı, risk ve hedeflerin netleştirilmesi" },
  { icon: Wrench, title: "Tasarım ve Uygulama", text: "Mimari, planlama, kurulum ve dokümantasyon" },
  { icon: ShieldCheck, title: "Güvenlik ve Uyum", text: "Politika, loglama, yedekleme ve süreç kontrolü" },
  { icon: Timer, title: "Sürdürülebilir Destek", text: "SLA, ticket yönetimi ve sürekli iyileştirme" },
];

export default async function ReferanslarimizPage() {
  const kvList = await kvGet<Referans[]>("site:referanslar");
  const selectedCustomers = (kvList && kvList.length > 0) ? kvList : fallbackCustomers;

  return (
    <main>
      <Header />
      <section className="min-h-screen bg-[#0A0E1A] pt-32 pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-16 text-center">
            <span className="text-sm font-semibold uppercase tracking-widest text-[#F5A623]">Müşterilerimiz</span>
            <h1 className="mt-3 mb-4 text-4xl font-extrabold text-white">Referanslarımız</h1>
            <p className="mx-auto max-w-2xl text-gray-400">
              500+ kurumsal müşteri deneyimimizle altyapı, güvenlik ve operasyon sürekliliği alanlarında kalıcı çözümler sunuyoruz.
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
                <h2 className="text-2xl font-bold text-white">Seçili Müşteriler</h2>
                <p className="mt-2 max-w-2xl text-sm text-gray-400">
                  Müşteri portföyümüzden, farklı sektörleri temsil eden öne çıkan kurumsal referansları seçili olarak paylaşıyoruz.
                </p>
              </div>
              <div className="text-sm text-gray-500">Tam müşteri listemiz talep üzerine paylaşılabilir.</div>
            </div>

            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {selectedCustomers.map((customer) => (
                <div key={customer.name} className="rounded-2xl border border-white/10 bg-[#0F1424] p-5">
                  <div className="mb-3 flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F5A623]/10">
                      <Globe className="h-5 w-5 text-[#F5A623]" />
                    </div>
                    <div className="min-w-0">
                        <h3 className="text-base font-bold text-white">{customer.name}</h3>
                        {customer.sector && (
                          <span className="mt-1 inline-block rounded-full bg-white/5 px-2 py-0.5 text-[11px] font-medium uppercase tracking-wide text-gray-400">
                            {customer.sector}
                          </span>
                        )}
                      </div>
                  </div>

                  {customer.website && (
                    <a href={customer.website} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm font-semibold text-[#F5A623] transition-colors hover:text-[#ffd08a]">
                      Web sitesini ziyaret et
                    </a>
                  )}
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
                  <span className="font-semibold text-gray-300">Çözüm:</span> {item.solution}
                </p>
                <p className="text-sm text-gray-400">
                  <span className="font-semibold text-gray-300">Sonuç:</span> {item.result}
                </p>
                <div className="mt-4 text-xs text-gray-500">Kurumsal gizlilik gereği firma isimleri paylaşılmamaktadır.</div>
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
            <h2 className="mb-3 text-2xl font-bold text-white">Siz de referanslarımız arasına katılın</h2>
            <p className="mx-auto mb-8 max-w-lg text-gray-400">İhtiyaçlarınızı birlikte netleştirelim, size özel yol haritası ve teklifimizi paylaşalım.</p>
            <a href="/iletisim" className="inline-flex items-center gap-2 rounded-xl bg-[#F5A623] px-8 py-4 font-bold text-black transition-all hover:bg-[#e6951a]">
              İletişime geç
            </a>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
