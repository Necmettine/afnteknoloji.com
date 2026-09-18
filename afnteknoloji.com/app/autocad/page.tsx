import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { PenTool, Building2, Cog, Layers, CheckCircle, Wrench, HeadphonesIcon, ShoppingCart } from "lucide-react";

export const metadata = { title: "AutoCAD & Autodesk Yazılım Lisansları | AFN Teknoloji", description: "AutoCAD, Revit, 3ds Max ve Autodesk kurumsal lisanslama çözümleri. Satış, eğitim ve teknik destek." };

const color = "#E51937";

const features = [
  { icon: PenTool, title: "AutoCAD 2D/3D Tasarım", desc: "Mimari, mekanik ve elektrik çizimler için endüstri standardı CAD yazılımı." },
  { icon: Building2, title: "Revit (BIM)", desc: "Bina bilgi modellemesi ile mimarlık, yapı ve MEP projelerinde koordinasyon." },
  { icon: Cog, title: "Inventor & Fusion 360", desc: "Mekanik tasarım, simülasyon ve üretim için profesyonel 3D CAD/CAM/CAE." },
  { icon: Layers, title: "Collection Paketleri", desc: "AEC, Product Design ve Media & Entertainment koleksiyonlarıyla tüm araçlar tek abonelikte." },
];

const products = [
  { name: "AutoCAD (Tek & Çok Kullanıcı)", desc: "2D/3D teknik çizim; DWG uyumlu, sektöre özel araç setleri dahil.", tags: ["AutoCAD", "AutoCAD LT", "Toolset", "DWG", "Subscription"] },
  { name: "Revit (BIM Çözümü)", desc: "Mimari, yapısal ve MEP tasarım için Building Information Modeling platformu.", tags: ["Revit", "BIM", "Architecture", "Structure", "MEP"] },
  { name: "Autodesk Inventor", desc: "Mekanik parça ve montaj tasarımı, simülasyon ve ürün dökümanı yönetimi.", tags: ["Inventor", "CAD", "CAM", "FEA", "PDM"] },
  { name: "Fusion 360", desc: "Bulut tabanlı entegre CAD/CAM/CAE; prototipleme ve küçük seri üretim.", tags: ["Fusion 360", "CAD/CAM", "Simulation", "Generative Design", "Cloud"] },
  { name: "3ds Max & Maya", desc: "3D modelleme, animasyon ve görselleştirme; mimari render ve VFX.", tags: ["3ds Max", "Maya", "Arnold", "V-Ray", "Render"] },
  { name: "Autodesk AEC Collection", desc: "AutoCAD, Revit, Civil 3D, Navisworks ve daha fazlası tek koleksiyon aboneliğinde.", tags: ["AEC Collection", "Civil 3D", "Navisworks", "InfraWorks", "FormIt"] },
];

const services = [
  { icon: ShoppingCart, title: "Lisans Satışı & Yenileme", desc: "Autodesk resmi reseller olarak tek kullanıcı, çok kullanıcı ve koleksiyon abonelikleri." },
  { icon: Wrench, title: "Dağıtım & Aktivasyon", desc: "Kurumsal dağıtım, network lisans sunucusu kurulumu ve toplu aktivasyon yönetimi." },
  { icon: HeadphonesIcon, title: "Teknik Destek & Eğitim", desc: "Yazılım kurulum desteği, lisans yönetimi ve kullanıcı eğitim organizasyonu." },
];

export default function AutocadPage() {
  return (
    <main className="min-h-screen bg-[#0A0E1A]">
      <Header />
      <section className="relative overflow-hidden px-4 pt-32 pb-20">
        <div className="absolute inset-0" style={{ background: `radial-gradient(ellipse at top left, ${color}15 0%, transparent 60%)` }} />
        <div className="relative z-10 mx-auto max-w-5xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium" style={{ borderColor: `${color}40`, background: `${color}15`, color }}>
            <PenTool className="h-4 w-4" />
            Autodesk Yetkili Lisans Satıcısı
          </div>
          <h1 className="mb-6 text-4xl font-black leading-tight text-white md:text-6xl">
            AutoCAD & <span style={{ color }}>Autodesk</span> Çözümleri
          </h1>
          <p className="mx-auto max-w-3xl text-xl leading-relaxed text-gray-400">
            AFN Teknoloji olarak AutoCAD, Revit, Inventor ve Autodesk koleksiyon lisanslarında satış, dağıtım ve teknik destek hizmetleri sunuyoruz.
          </p>
          <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
            <a href="/iletisim" className="rounded-xl px-8 py-4 font-bold text-white transition-all hover:shadow-lg" style={{ background: color }}>
              Lisans Teklifi Al
            </a>
            <a href="/cozumlerimiz" className="rounded-xl border border-white/20 px-8 py-4 font-semibold text-white transition-all hover:bg-white/5">
              Çözümlerimiz
            </a>
          </div>
        </div>
      </section>

      <section className="px-4 py-16">
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-12 text-center text-3xl font-bold text-white">Neden Autodesk?</h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {features.map((f) => (
              <div key={f.title} className="rounded-2xl border border-white/8 bg-white/3 p-6">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl" style={{ background: `${color}18` }}>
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
          <h2 className="mb-4 text-center text-3xl font-bold text-white">Autodesk Ürün Portföyü</h2>
          <p className="mb-12 text-center text-gray-400">Lisans satışı, network dağıtımı ve teknik destek hizmetleri sunuyoruz.</p>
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
                <div className="mb-4 mx-auto flex h-14 w-14 items-center justify-center rounded-2xl" style={{ background: `${color}12` }}>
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
        <div className="mx-auto max-w-3xl rounded-3xl border p-12 text-center" style={{ borderColor: `${color}30`, background: `linear-gradient(135deg, ${color}10, ${color}05)` }}>
          <h2 className="mb-4 text-3xl font-black text-white">Autodesk Lisans Teklifi Alın</h2>
          <p className="mb-8 text-gray-400">AutoCAD veya Autodesk koleksiyon lisansları için uzman ekibimizle iletişime geçin.</p>
          <a href="/iletisim" className="inline-block rounded-xl px-10 py-4 text-lg font-bold text-white transition-all hover:shadow-lg" style={{ background: color }}>
            Bizimle İletişime Geçin
          </a>
        </div>
      </section>
      <Footer />
    </main>
  );
}
