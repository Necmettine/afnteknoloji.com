import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {
  ShieldCheck, Radar, FileText, Activity, Brain, Network,
  AlertTriangle, Cpu, Lock, BarChart3, Wrench, FileCode2,
  Eye, ServerCog, Cloud, KeyRound, CheckCircle, Award, Zap,
  Building2, Target, GitBranch, Scale, Github
} from "lucide-react";

const heroStats = [
  { value: "68+", label: "Güvenlik Kontrol Noktası" },
  { value: "32+", label: "Denetim Modülü" },
  { value: "8",   label: "Tehdit Aktör Profili" },
  { value: "15+", label: "Sektör Karşılaştırması" },
];

const coreFeatures = [
  { icon: Radar, title: "WAN + LAN + DMZ Kapsamlı Tarama", desc: "FortiGate üzerinden WAN IP'leri otomatik keşfedilir; iç ağ, dış ağ ve DMZ tek seferde taranır. Hem dışarıdan görünen yüzey hem de iç ağ zafiyetleri tek raporda." },
  { icon: Brain, title: "AI Destekli Türkçe Yönetici Raporu", desc: "OpenAI / Anthropic / Gemini entegrasyonu ile bulgular Türkçe yönetici özetine, eylem planına ve KVKK / ISO 27001 uyumluluk analizine dönüştürülür." },
  { icon: Target, title: "Threat Actor Attribution (MITRE ATT&CK)", desc: "Bulgular Conti, LockBit 3.0, BlackCat/ALPHV, FIN7, Volt Typhoon, Lazarus gibi 8+ ransomware/APT grubunun TTP'leri ile eşleştirilir. 'Bu ortam %X oranında Conti saldırı kalıbına uyuyor.'" },
  { icon: BarChart3, title: "Sektör Benchmark Karşılaştırması", desc: "Finans, sağlık, üretim, eğitim, kamu, perakende, bilişim gibi 15+ Türkiye KOBİ sektörü için Critical/High/Toplam bulgu ortalamasına göre konumlama." },
  { icon: Wrench, title: "Otomatik PowerShell Düzeltme Scripti", desc: "PrintNightmare, SMB1, WDigest, LM Hash, LDAP Signing, TLS 1.0, Office Macro, KRBTGT rotate gibi 12+ bulgu için hazır .ps1 fix scripti üretilir." },
  { icon: AlertTriangle, title: "Ransomware Readiness Score", desc: "Yedek izolasyonu, KRBTGT rotation, MFA, EDR varlığı, SMB1 durumu ve daha fazlasını birleştirerek ransomware'e karşı hazır olma puanı." },
];

const auditModules = [
  { icon: ServerCog, title: "Active Directory & Kerberoasting", desc: "DCSync, KRBTGT yaşı, AS-REP roastable, Unconstrained Delegation, Stale Admin, Ghost Devices, Password policy denetimi." },
  { icon: Network, title: "Switch & Mikrotik (SSH/SNMP)", desc: "Cisco, Zyxel, HPE/Aruba, Mikrotik üzerinde firmware/CVE, varsayılan kullanıcı, VLAN, STP, port-security ve loglama denetimi." },
  { icon: ShieldCheck, title: "FortiGate / Sophos / Firewall API", desc: "FortiGate REST API ile policy, NAT, SSL-VPN, IPS, web filter, certificate ve admin profile denetimi. WAN IP'ler otomatik DMZ taraması için yakalanır." },
  { icon: Cloud, title: "ESXi / vCenter / Veeam", desc: "ESXi sürümü, OpenSLP, lockdown mode, Veeam backup job durumu, immutability ve repository izolasyon denetimi (CVE-2021-21974 dahil)." },
  { icon: Building2, title: "Microsoft 365 (Graph API)", desc: "Conditional Access, MFA enforcement, Legacy Auth, Global Admin sayısı, secure score, mailbox audit ve risk-based sign-in policy denetimi." },
  { icon: Eye, title: "Web Pentest & Sensitive File Discovery", desc: ".git/HEAD, .env, web.config, backup.zip gibi hassas dosya keşfi; baseline soft-404 koruması ile false positive elenmiş SQLi/XSS/CORS probe." },
  { icon: Cpu, title: "Cihaz Parmak İzi / Fingerprint", desc: "HPE iLO, Dell iDRAC, Synology DSM, QNAP QTS, IP kamera, yazıcı ve switch'leri model + firmware seviyesinde tanır; yanlış sınıflama elenir." },
  { icon: Lock, title: "Hyper-V / VMware / Backup İzolasyon", desc: "Sanallaştırma host konfigürasyonu, snapshot/backup ağ izolasyonu, immutability ve LSASS koruma denetimi." },
];

const reportingFeatures = [
  { icon: FileText, title: "Yönetici PDF (Türkçe)", desc: "Renk kodlu öncelik tablosu, ısı haritası, MITRE ATT&CK eşlemesi, sektör karşılaştırması ve 30/60/90 günlük eylem planı." },
  { icon: FileCode2, title: "PowerShell .ps1 Auto-Fix", desc: "Müşteri klasörüne her tarama sonrası otomatik üretilen, tek tıkla çalıştırılabilir düzeltme scripti." },
  { icon: GitBranch, title: "CSV / HTML / JSON Export", desc: "SIEM, SOAR ve ticket sistemleri için makine okunabilir formatlarda dışa aktarım." },
  { icon: Scale, title: "KVKK / ISO 27001 / NIST CSF / CIS", desc: "Her bulgu için ilgili kontrol maddesi eşlemesi; uyumluluk denetimleri için kanıt seti." },
];

const flow = [
  { step: "01", title: "Ortam Profili", desc: "Şirket, sektör, çalışan sayısı, kritik varlıklar ve domain bilgileri alınır." },
  { step: "02", title: "Otomatik Keşif", desc: "Ağdaki tüm cihazlar, FortiGate WAN IP'leri, AD, M365, ESXi, Veeam tek tıkla keşfedilir." },
  { step: "03", title: "Yetkili Denetim", desc: "WMI / LDAP / SSH / REST API ile 32+ modülde 68+ kontrol noktası işletilir." },
  { step: "04", title: "AI Analiz + Rapor", desc: "Bulgular AI ile Türkçe yönetici raporuna, MITRE eşlemesine ve eylem planına dönüştürülür." },
  { step: "05", title: "Otomatik Düzeltme", desc: "PowerShell auto-fix scripti üretilir; müşteri ortamı saatler içinde sertleştirilir." },
];

export default function AfnRiskScanPage() {
  return (
    <main className="min-h-screen bg-[#0A0E1A]">
      <Header />

      {/* HERO */}
      <section className="relative overflow-hidden px-4 pt-32 pb-20">
        <div className="absolute inset-0 bg-gradient-to-br from-[#F5A623]/10 via-transparent to-[#007DB8]/10" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(245,166,35,0.08),transparent_40%)]" />
        <div className="relative z-10 mx-auto max-w-6xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#F5A623]/30 bg-[#F5A623]/10 px-4 py-2 text-sm font-medium text-[#F5A623]">
            <Zap className="h-4 w-4" />
            AFN RiskScan — Yerli Siber Risk Tarama Platformu
          </div>
          <h1 className="mb-6 text-4xl font-black leading-tight text-white md:text-6xl">
            Tek Tıkla <span className="text-[#F5A623]">Siber Risk</span> Taraması
          </h1>
          <p className="mx-auto max-w-3xl text-xl leading-relaxed text-gray-400">
            AFN Teknoloji&apos;nin geliştirdiği <strong className="text-white">AFN RiskScan</strong>, kurumsal ağınızı dışarıdan ve içeriden saatler içinde tarar; AI destekli Türkçe yönetici raporu, MITRE ATT&amp;CK tehdit aktör eşlemesi ve hazır PowerShell düzeltme scripti üretir.
          </p>

          <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
            <a href="/iletisim" className="rounded-xl bg-[#F5A623] px-8 py-4 font-bold text-black transition-all hover:bg-[#e6951a] hover:shadow-lg hover:shadow-[#F5A623]/30">
              Demo Talep Et
            </a>
            <a href="https://github.com/Afn-Teknoloji/AfnRiskScan-CE" target="_blank" rel="noopener noreferrer" className="rounded-xl border border-white/20 px-8 py-4 font-semibold text-white transition-all hover:bg-white/5 inline-flex items-center justify-center gap-2">
              <Github className="h-5 w-5" />
              Ücretsiz CE — GitHub
            </a>
          </div>

          <div className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-4">
            {heroStats.map((s) => (
              <div key={s.label} className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur">
                <div className="text-3xl font-black text-[#F5A623] md:text-4xl">{s.value}</div>
                <div className="mt-1 text-xs text-gray-400 md:text-sm">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* VIDEO HERO — Detaylı Demo */}
      <section className="px-4 pb-12">
        <div className="mx-auto max-w-5xl">
          <div className="mb-6 text-center">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#F5A623]/30 bg-[#F5A623]/10 px-3 py-1 text-xs font-medium text-[#F5A623]">
              🎬 5 DAKİKADA TANIYIN
            </div>
            <h2 className="text-2xl font-bold text-white md:text-3xl">AFN RiskScan — Detaylı Demo</h2>
            <p className="mt-2 text-sm text-gray-400">Aracın nasıl çalıştığını, hangi kontrolleri yaptığını adım adım izleyin.</p>
          </div>
          <div className="relative overflow-hidden rounded-2xl border border-[#F5A623]/20 shadow-2xl shadow-[#F5A623]/10" style={{paddingBottom: "56.25%"}}>
            <iframe
              className="absolute inset-0 h-full w-full"
              src="https://www.youtube.com/embed/1hqwQLhiajk?rel=0"
              title="AFN RiskScan — Detaylı Demo"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>
        </div>
      </section>

      {/* CORE FEATURES */}
      <section id="ozellikler" className="px-4 py-16">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#F5A623]/20 bg-[#F5A623]/5 px-3 py-1 text-xs font-medium text-[#F5A623]">
              <Activity className="h-3 w-3" /> Temel Yetenekler
            </div>
            <h2 className="mb-3 text-3xl font-bold text-white md:text-4xl">Klasik tarayıcılardan farkımız ne?</h2>
            <p className="mx-auto max-w-2xl text-gray-400">Sadece CVE listeleyen değil; tehdidi gerçek aktörle eşleyen, sektörle kıyaslayan ve düzeltme scriptini de üreten <strong className="text-white">bütünleşik</strong> platform.</p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {coreFeatures.map((f) => (
              <div key={f.title} className="group rounded-2xl border border-white/8 bg-white/3 p-6 transition-all hover:-translate-y-1 hover:border-[#F5A623]/40 hover:bg-white/5">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#F5A623]/15 transition-colors group-hover:bg-[#F5A623]/25">
                  <f.icon className="h-6 w-6 text-[#F5A623]" />
                </div>
                <h3 className="mb-2 font-bold text-white">{f.title}</h3>
                <p className="text-sm leading-relaxed text-gray-400">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* THREAT ACTOR HIGHLIGHT */}
      <section className="px-4 py-16">
        <div className="mx-auto max-w-6xl">
          <div className="rounded-3xl border border-red-500/20 bg-gradient-to-br from-red-500/10 via-transparent to-[#F5A623]/10 p-8 md:p-12">
            <div className="grid items-center gap-10 md:grid-cols-2">
              <div>
                <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-red-500/30 bg-red-500/10 px-3 py-1 text-xs font-medium text-red-400">
                  <Target className="h-3 w-3" /> YENİ — Threat Actor Attribution
                </div>
                <h2 className="mb-4 text-3xl font-bold text-white">Hangi ransomware grubu sizi hedef alır?</h2>
                <p className="mb-6 leading-relaxed text-gray-300">
                  AFN RiskScan, ortamdaki bulguları MITRE ATT&amp;CK üzerinden <strong className="text-white">8+ bilinen ransomware ve APT grubunun</strong> taktik, teknik ve prosedürleri (TTPs) ile eşleştirir. Hangi grubun saldırı kalıbına ne kadar uyduğunuzu yüzde olarak görürsünüz.
                </p>
                <ul className="space-y-2 text-sm text-gray-300">
                  {["Conti / Wizard Spider (G0102)","LockBit 3.0 (G1015)","BlackCat / ALPHV (G1068)","FIN7 / Carbanak (G0046)","Volt Typhoon (G1017)","Lazarus Group (G0032)","EsxiArgs","DeadBolt (QNAP NAS)"].map(a => (
                    <li key={a} className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-red-400" />{a}</li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl border border-white/10 bg-[#0D1220] p-6 font-mono text-sm">
                <div className="mb-3 flex items-center gap-2 text-xs text-gray-500">
                  <span className="h-2.5 w-2.5 rounded-full bg-red-500" />
                  <span className="h-2.5 w-2.5 rounded-full bg-yellow-500" />
                  <span className="h-2.5 w-2.5 rounded-full bg-green-500" />
                  <span className="ml-2">threat_actor_match.json</span>
                </div>
                <pre className="overflow-x-auto text-xs leading-relaxed text-gray-300">{`{
  "actor":  "LockBit 3.0",
  "mitre":  "G1015",
  "match":  78,
  "hits":   [
    "FortiGate SSL VPN",
    "RDP Exposed",
    "Stale Admin",
    "PsExec",
    "Backup Veeam"
  ],
  "verdict": "🚨 Yüksek uyum"
}`}</pre>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* AUDIT MODULES */}
      <section className="px-4 py-16">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <h2 className="mb-3 text-3xl font-bold text-white md:text-4xl">32+ Denetim Modülü</h2>
            <p className="mx-auto max-w-2xl text-gray-400">Ağ donanımından bulut servislerine, Active Directory&apos;den web uygulamasına kadar her katman.</p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {auditModules.map((m) => (
              <div key={m.title} className="rounded-2xl border border-white/8 bg-white/3 p-6 transition-colors hover:border-[#007DB8]/40">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#007DB8]/15">
                  <m.icon className="h-6 w-6 text-[#007DB8]" />
                </div>
                <h3 className="mb-2 text-sm font-bold text-white">{m.title}</h3>
                <p className="text-xs leading-relaxed text-gray-400">{m.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FLOW */}
      <section className="px-4 py-16">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <h2 className="mb-3 text-3xl font-bold text-white md:text-4xl">5 Adımda Risk Taraması</h2>
            <p className="text-gray-400">Müşteri lokasyonunda yarım gün içinde tüm süreç tamamlanır.</p>
          </div>
          <div className="grid gap-4 md:grid-cols-5">
            {flow.map((f) => (
              <div key={f.step} className="rounded-2xl border border-white/8 bg-gradient-to-b from-white/5 to-transparent p-5">
                <div className="mb-3 text-3xl font-black text-[#F5A623]">{f.step}</div>
                <h3 className="mb-2 text-sm font-bold text-white">{f.title}</h3>
                <p className="text-xs leading-relaxed text-gray-400">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* REPORTING */}
      <section className="px-4 py-16">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <h2 className="mb-3 text-3xl font-bold text-white md:text-4xl">Raporlama &amp; Çıktılar</h2>
            <p className="text-gray-400">Sadece zafiyet listesi değil — yönetime sunulabilir, aksiyon alınabilir çıktılar.</p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {reportingFeatures.map((r) => (
              <div key={r.title} className="rounded-2xl border border-white/8 bg-white/3 p-6 transition-colors hover:border-[#F5A623]/40">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#F5A623]/15">
                  <r.icon className="h-6 w-6 text-[#F5A623]" />
                </div>
                <h3 className="mb-2 text-sm font-bold text-white">{r.title}</h3>
                <p className="text-xs leading-relaxed text-gray-400">{r.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* COMPLIANCE BADGES */}
      <section className="px-4 py-12">
        <div className="mx-auto max-w-5xl">
          <div className="rounded-2xl border border-white/10 bg-white/3 p-8">
            <div className="mb-6 text-center">
              <h3 className="text-xl font-bold text-white">Uyumluluk Çerçeveleri</h3>
              <p className="mt-2 text-sm text-gray-400">Her bulgu ilgili kontrol maddesi ile eşlenir.</p>
            </div>
            <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
              {["KVKK","ISO 27001","NIST CSF","CIS Controls v8"].map(c => (
                <div key={c} className="flex items-center justify-center gap-2 rounded-xl border border-[#F5A623]/20 bg-[#F5A623]/5 px-4 py-3 text-center">
                  <Award className="h-4 w-4 text-[#F5A623]" />
                  <span className="text-sm font-bold text-white">{c}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Open Source CE callout */}
      <section className="px-4 py-12">
        <div className="mx-auto max-w-5xl rounded-3xl border border-white/10 bg-gradient-to-r from-[#0D1220] to-[#1a1f2e] p-8 md:p-12">
          <div className="grid items-center gap-8 md:grid-cols-[1fr_auto]">
            <div>
              <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-green-500/30 bg-green-500/10 px-3 py-1 text-xs font-medium text-green-400">
                <Github className="h-3 w-3" /> Açık Kaynak — MIT Lisansı
              </div>
              <h2 className="mb-3 text-2xl font-bold text-white">AFN RiskScan Community Edition</h2>
              <p className="text-gray-400">
                Ücretsiz, tek dosya PowerShell tarayıcı: ağ keşfi, port tarama, 8 Windows güvenlik kontrolü, çift dilli HTML/CSV rapor.
                İnceleyin, değiştirin, paylaşın — kurulum gerektirmez, tek satırla çalışır.
              </p>
            </div>
            <div className="flex flex-col gap-3">
              <a href="https://github.com/Afn-Teknoloji/AfnRiskScan-CE" target="_blank" rel="noopener noreferrer" className="rounded-xl bg-white px-6 py-3 font-bold text-black transition-all hover:bg-gray-200 inline-flex items-center justify-center gap-2">
                <Github className="h-5 w-5" />
                GitHub'da Star Ver
              </a>
              <a href="https://github.com/Afn-Teknoloji/AfnRiskScan-CE/releases/latest" target="_blank" rel="noopener noreferrer" className="rounded-xl border border-white/20 px-6 py-3 font-semibold text-white text-center hover:bg-white/5">
                v1.0.0 İndir
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 py-20">
        <div className="mx-auto max-w-3xl rounded-3xl border border-[#F5A623]/20 bg-gradient-to-r from-[#F5A623]/10 to-[#007DB8]/10 p-12 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#F5A623]/30 bg-[#F5A623]/10 px-3 py-1 text-xs font-medium text-[#F5A623]">
            <KeyRound className="h-3 w-3" /> Ücretsiz Demo Taraması
          </div>
          <h2 className="mb-4 text-3xl font-black text-white md:text-4xl">Ortamınızdaki saklı riskleri 1 günde görün</h2>
          <p className="mb-8 text-gray-400">AFN Teknoloji uzman ekibi, kuruluşunuza özel pilot tarama gerçekleştirsin. AI destekli yönetici raporu ve düzeltme planı ile birlikte teslim edilir.</p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a href="/iletisim" className="rounded-xl bg-[#F5A623] px-10 py-4 text-lg font-bold text-black transition-all hover:bg-[#e6951a] hover:shadow-lg hover:shadow-[#F5A623]/30">
              Pilot Tarama Talep Et
            </a>
            <a href="/destek" className="rounded-xl border border-white/20 px-10 py-4 text-lg font-semibold text-white transition-all hover:bg-white/5">
              Detaylı Bilgi
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
