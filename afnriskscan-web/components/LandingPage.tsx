"use client";

import Image from "next/image";
import { useEffect, useState, type CSSProperties, type FormEvent, type ReactElement } from "react";
import { trackEvent } from "./AnalyticsEvents";
import { AnimatedCounter } from "./AnimatedCounter";
import { ArchitectureFlow } from "./ArchitectureFlow";
import { HeroCinematicVisual } from "./HeroCinematicVisual";
import { ProofFindingCard } from "./ProofFindingCard";
import { ReportEmbedFrame } from "./ReportEmbedFrame";

type Locale = "tr" | "en";
type IconName = "shield" | "network" | "key" | "cpu" | "globe" | "chart" | "building" | "pin" | "phone" | "mail" | "check" | "arrow";

type Feature = {
  icon: IconName;
  accent: string;
  title: string;
  desc: string;
};

type Module = {
  icon: IconName;
  title: string;
  desc: string;
  bullets: string[];
};

const iconPaths: Record<IconName, ReactElement> = {
  shield: (
    <path
      d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  ),
  network: (
    <path
      d="M6 7.5h12M6 16.5h12M8.25 7.5v9m7.5-9v9M4.5 4.5h3v3h-3v-3Zm12 0h3v3h-3v-3Zm-12 12h3v3h-3v-3Zm12 0h3v3h-3v-3Z"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  ),
  key: (
    <path
      d="M15.75 5.25a3 3 0 0 1 3 3m3 0a6 6 0 0 1-7.029 5.912c-.563-.097-1.159.026-1.563.43L10.5 17.25H8.25v2.25H6v2.25H2.25v-2.818c0-.597.237-1.17.659-1.591l6.499-6.499c.404-.404.527-1 .43-1.563A6 6 0 1 1 21.75 8.25Z"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  ),
  cpu: (
    <path
      d="M8.25 3v1.5M12 3v1.5M15.75 3v1.5M8.25 19.5V21M12 19.5V21m3.75-1.5V21M3 8.25h1.5M3 12h1.5M3 15.75h1.5m15-7.5H21M19.5 12H21m-1.5 3.75H21M6.75 4.5h10.5A2.25 2.25 0 0 1 19.5 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25H6.75a2.25 2.25 0 0 1-2.25-2.25V6.75A2.25 2.25 0 0 1 6.75 4.5Zm1.5 3.75h7.5v7.5h-7.5v-7.5Z"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  ),
  globe: (
    <path
      d="M12 21a9 9 0 1 0 0-18m0 18c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m-7.843 4.582A11.953 11.953 0 0 0 12 10.5c2.998 0 5.74-1.1 7.843-2.918M3.284 14.253A17.92 17.92 0 0 0 12 16.5c3.176 0 6.15-.824 8.716-2.247"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  ),
  chart: (
    <path
      d="M4.5 19.5V12m7.5 7.5V4.5m7.5 15v-10.5M3 21h18"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  ),
  building: (
    <path
      d="M3.75 21h16.5M5.25 21V6.75A.75.75 0 0 1 6 6h4.5a.75.75 0 0 1 .75.75V21m0 0V3.75A.75.75 0 0 1 12 3h6a.75.75 0 0 1 .75.75V21M8.25 9.75h.008m-.008 3h.008m-.008 3h.008m6-6h.008m-.008 3h.008m-.008 3h.008"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  ),
  pin: (
    <>
      <path d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M19.5 10.5c0 7.142-7.5 10.5-7.5 10.5S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  phone: (
    <path
      d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106a1.125 1.125 0 0 0-1.173.417l-.97 1.293a1.125 1.125 0 0 1-1.21.378 12.035 12.035 0 0 1-7.143-7.143 1.125 1.125 0 0 1 .378-1.21l1.293-.97a1.125 1.125 0 0 0 .417-1.173L7.213 3.102A1.125 1.125 0 0 0 6.122 2.25H4.75A2.25 2.25 0 0 0 2.5 4.5v2.25Z"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  ),
  mail: (
    <path
      d="M21.75 6.75v10.5A2.25 2.25 0 0 1 19.5 19.5h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15A2.25 2.25 0 0 0 2.25 6.75m19.5 0-8.47 5.929a2.25 2.25 0 0 1-2.56 0L2.25 6.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  ),
  check: <path d="m4.5 12.75 6 6 9-13.5" strokeLinecap="round" strokeLinejoin="round" />,
  arrow: <path d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" strokeLinecap="round" strokeLinejoin="round" />,
};

function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  return (
    <svg width={size} height={size} fill="none" stroke="currentColor" strokeWidth={1.7} viewBox="0 0 24 24" aria-hidden="true">
      {iconPaths[name]}
    </svg>
  );
}

const content = {
  tr: {
    lang: "tr",
    switchHref: "/en",
    switchLabel: "EN",
    navGroups: [
      {
        label: "Risk Denetimi",
        items: [
          { href: "#positioning", label: "Neden Farklı?" },
          { href: "#features", label: "Yetkinlikler" },
          { href: "#modules", label: "Modül Kapsamı" },
          { href: "#controls", label: "68+ Kontrol" },
        ],
      },
      {
        label: "Platform",
        items: [
          { href: "#demo-flow", label: "Demo Akışı" },
          { href: "#use-cases", label: "Sektör Senaryoları" },
          { href: "#screens", label: "Ürün Ekranları" },
          { href: "#comparison", label: "Karşılaştırma" },
        ],
      },
      {
        label: "Raporlama",
        items: [
          { href: "#ai", label: "AI Analizi" },
          { href: "#reporting", label: "Raporlama Modeli" },
          { href: "#report-screen", label: "Örnek HTML Rapor" },
        ],
      },
      {
        label: "Kaynaklar",
        items: [
          { href: "#community-edition", label: "CE Deneme Sürümü" },
          { href: "#faq", label: "SSS" },
          { href: "/zafiyet-tarama", label: "Zafiyet Tarama" },
          { href: "/m365-guvenlik-denetimi", label: "M365 Denetimi" },
          { href: "/firewall-audit", label: "Firewall Audit" },
        ],
      },
      {
        label: "Şirket",
        items: [
          { href: "#about", label: "Hakkımızda" },
          { href: "#contact", label: "İletişim" },
        ],
      },
    ],
    hero: {
      title: "AfnRiskScan",
      subtitle: "Kurumsal ağınızdaki gerçek riski tek platformda görün.",
      text:
        "Windows üzerinde çalışan AfnRiskScan; iç ağ keşfi, 30 kimlikli audit modülü, 20 pasif güvenlik kontrolü, dış yüzey analizi, Microsoft 365 denetimi ve AI destekli raporlamayı tek akışta birleştirir.",
      primary: "Demo Talep Et",
      secondary: "Modülleri İncele",
      slides: [
        {
          label: "Görünürlük",
          kicker: "Kurumsal kapsam",
          title: "Bir sonraki denetimde “bilmiyorduk” dememek için.",
          text: "AfnRiskScan; iç ağ, dış yüzey, AD, M365, firewall ve yedekleme katmanındaki gerçek riskleri tek denetim akışında görünür hale getirir.",
          visual: "map",
          risks: ["İnternete açık firewall yönetimi", "MFA'sız ayrıcalıklı hesaplar", "Geniş izinli kritik paylaşım", "Yedek immutability boşluğu"],
          scanLines: ["Board-ready: güvenlik skoru + kritik risk zinciri", "Evidence: IP, servis, cihaz ailesi, audit kaydı", "Coverage: iç ağ + dış yüzey + M365", "Outcome: ne riskli, neden riskli, nasıl kapatılır"],
          badges: [
            { value: "51/100", label: "Güvenlik skoru" },
            { value: "4", label: "Kapsam katmanı" },
          ],
        },
        {
          label: "Denetim",
          kicker: "Kimlikli audit",
          title: "Sadece port değil; AD, M365, firewall ve backup kanıtı.",
          text: "30 kimlikli audit modülü ve 68+ kontrol ailesiyle IT ekibinin normalde ayrı ayrı bakacağı güvenlik boşlukları aynı raporda birleşir.",
          visual: "audit",
          risks: ["Kerberoasting / delegation sinyalleri", "Legacy auth ve Conditional Access boşluğu", "FortiGate trusted host eksikleri", "Veeam encryption / offsite gap"],
          scanLines: ["Authenticated audit: AD, Windows, SQL, FortiGate", "Cloud posture: M365 MFA, legacy auth, Secure Score", "Backup posture: Veeam freshness, encryption, immutability", "Passive checks: SMBv1, RDP NLA, TLS, DNS, camera"],
          badges: [
            { value: "30", label: "Kimlikli modül" },
            { value: "68+", label: "Kontrol ailesi" },
          ],
        },
        {
          label: "Aksiyon",
          kicker: "AI çıktısı",
          title: "AI raporu değil; uygulanabilir çözüm planı.",
          text: "Evidence bundle AI'a gönderilir; çıktı yönetici özeti, attack timeline, iş etkisi, öncelikli aksiyon, komut/click-path ve doğrulama yöntemi olarak döner.",
          visual: "ai",
          risks: ["Attack timeline hazır", "İlk öncelikli aksiyonlar", "Platforma özel çözüm adımı", "Eksik kanıt / coverage gap"],
          scanLines: ["AI input: customer profile + findings + audit logs", "Schema: topRisks, businessImpact, priorityActions", "Rule: kanıt yoksa CVE uydurma", "Fix: PowerShell / FortiGate CLI / Entra click-path"],
          badges: [
            { value: "Strict", label: "JSON şema" },
            { value: "3", label: "Çıktı katmanı" },
          ],
        },
        {
          label: "Rapor",
          kicker: "Yönetici özeti",
          title: "Teknik kanıtı yönetime anlatan rapor.",
          text: "HTML sunum raporu, PDF, CSV/Excel, trend ve geçmiş çıktılarıyla yönetim kararını ve teknik kapatma planını aynı dosyada buluşturur.",
          visual: "report",
          risks: ["51/100 güvenlik skoru", "12 kritik birleşik bulgu", "Attack timeline görünümü", "Varlık bazlı kanıt defteri"],
          scanLines: ["Presentation report: yönetici özeti + skor", "Technical report: varlık, port, servis, kanıt", "Exports: HTML, PDF, CSV/Excel", "Trend: önceki taramalarla iyileşme takibi"],
          badges: [
            { value: "12", label: "Kritik bulgu" },
            { value: "HTML", label: "Sunum raporu" },
          ],
        },
      ],
      stats: [
        { value: "68+", label: "Tek tek güvenlik kontrolü" },
        { value: "30", label: "Kimlikli audit modülü" },
        { value: "65.535", label: "Host başı port kapsamı" },
        { value: ".NET 8", label: "Windows WPF platformu" },
      ],
      scanLines: [
        "Discovery: ICMP + TCP fallback + AD seed merge",
        "Authenticated audit: AD, Windows, SQL, FortiGate, Palo Alto, VMware, Veeam",
        "Passive checks: SMBv1, RDP NLA, TLS, DNS, mail, SIP, camera, container",
        "AI backend: Responses API + strict JSON schema",
      ],
      risks: ["FortiGate admin exposure", "MFA gap on privileged identities", "Public NAS share", "Veeam immutability gap"],
    },
    trustStrip: {
      items: [
        { label: "Yetkili kapsam", detail: "Yalnızca onaylı sistemlerde denetim" },
        { label: "AFN Teknoloji", detail: "Yerli kurumsal geliştirme" },
        { label: "Kanıt odaklı", detail: "CVE uydurma yok, coverage gap şeffaf" },
      ],
    },
    proof: {
      title: "Platformdan *çıkan gerçek aksiyon*",
      text: "Örnek bulgular; üretim raporunda platforma özel komut, CLI veya Entra click-path ile birlikte gelir. Kartlara tıklayarak örnek düzeltme adımını görün.",
      findings: [
        {
          severity: "CRIT" as const,
          title: "Ayrıcalıklı hesaplarda MFA eksik",
          remediation: "# Entra / AD denetim sonrası örnek kontrol\nGet-MgUser -All | Where-Object { $_.StrongAuthenticationMethods.Count -eq 0 }",
          verify: "MFA politikası uygulandıktan sonra liste boşalmalı veya yalnızca istisna hesaplar kalmalı.",
        },
        {
          severity: "HIGH" as const,
          title: "FortiGate yönetim arayüzü güvenilir host kısıtı zayıf",
          remediation: "config system admin\n  edit admin\n    set trusthost1 10.0.0.0/8\n  next\nend",
          verify: "Yalnızca tanımlı alt ağlardan GUI/SSH erişimi mümkün olmalı.",
        },
        {
          severity: "HIGH" as const,
          title: "Veeam yedek immutability veya offsite boşluğu",
          remediation: "# Repository immutability ve copy job durumunu doğrulayın\nGet-VBRBackupRepository | Select Name, IsImmutabilityEnabled",
          verify: "Kritik job'larda immutability ve ikinci kopya etkin görünmeli.",
        },
      ],
    },
    reportEmbed: {
      title: "Canlı örnek HTML sunum raporu önizlemesi",
      openLabel: "Tam ekran aç",
    },
    features: {
      title: "Tarayıcı değil, *kanıt odaklı* risk platformu",
      text:
        "Dokümanlarda görünen mimariyle siteyi eşleştirdik: AfnRiskScan yalnızca port bulan bir araç değil, kanıt toplayan, risk üreten ve raporu karar diline çeviren bir denetim platformu.",
      items: [
        { icon: "network", accent: "#38bdf8", title: "İç ağ keşfi", desc: "ICMP, TCP fallback, AD seed, MAC vendor ve servis sınıflandırma ile varlık haritası oluşturur." },
        { icon: "key", accent: "#38bdf8", title: "Kimlikli denetim", desc: "Yetkili hesaplarla AD, Windows, SQL, firewall, hypervisor, backup ve storage kontrolleri çalıştırır." },
        { icon: "globe", accent: "#38bdf8", title: "Dış yüzey analizi", desc: "DNS, subdomain, web header, TLS, mail posture ve internet port görünürlüğünü birleştirir." },
        { icon: "cpu", accent: "#38bdf8", title: "Pasif güvenlik testleri", desc: "Saldırı denemeden SMBv1, RDP NLA, default credential, banner-CVE ve exposure sinyallerini ölçer." },
        { icon: "chart", accent: "#38bdf8", title: "Evidence bundle", desc: "Bulgular IP, cihaz, kanıt ve iş etkisi bağlamıyla raporlanabilir veri paketlerine dönüşür." },
        { icon: "shield", accent: "#38bdf8", title: "Yönetici raporu", desc: "Teknik rapor, HTML sunum raporu, PDF, CSV/Excel ve geçmiş tarama çıktılarıyla aksiyon üretir." },
      ] as Feature[],
    },
    positioning: {
      title: "AfnRiskScan bir *IP scanner değildir*",
      text:
        "Basit ağ tarayıcıları çoğunlukla host, port ve banner listesi üretir. AfnRiskScan ise bu veriyi kimlikli audit, dış yüzey, Microsoft 365, pasif kontroller, kanıt paketi, AI yorumu ve doğrulanabilir aksiyon planıyla birleştirir.",
      cards: [
        {
          kicker: "Basit tarama",
          title: "Ne açık?",
          body: "IP aralığı taranır, portlar listelenir, bazen servis banner bilgisi gösterilir. Sonuç teknik kalır ve önceliklendirme çoğu zaman kullanıcıya bırakılır.",
          points: ["Host ve port listesi", "Sınırlı servis bilgisi", "Manuel yorum ihtiyacı"],
        },
        {
          kicker: "AfnRiskScan yaklaşımı",
          title: "Neden risk?",
          body: "Varlık ailesi, servis, kimlikli audit sonucu, pasif güvenlik sinyali, dış yüzey ve müşteri profili aynı risk kaydında toplanır. Bulgular kanıtla ve iş etkisiyle bağlanır.",
          points: ["Cihaz ve servis sınıflandırma", "Kimlikli + pasif kontrol korelasyonu", "Kanıt, şiddet ve kapsam boşluğu"],
        },
        {
          kicker: "Çıktı",
          title: "Nasıl düzeltilir?",
          body: "AI ve raporlama katmanı; yönetici özeti, saldırı senaryosu, öncelikli aksiyon, komut/click-path ve doğrulama yöntemi üretmek üzere yapılandırılmıştır.",
          points: ["Öncelikli çözüm listesi", "Platforma özel adımlar", "Düzeltme sonrası doğrulama"],
        },
      ],
    },
    comparison: {
      title: "Klasik araçlardan *farkı*",
      text: "AfnRiskScan, tek başına port listesi veya ham zafiyet çıktısı üretmek yerine yetkili kapsamda kanıt, bağlam, öncelik ve aksiyon üretir.",
      columns: ["Kabiliyet", "Klasik IP scanner", "AfnRiskScan"],
      rows: [
        ["Varlık keşfi", "Host ve port listesi", "Host, servis, cihaz ailesi, AD seed, MAC vendor ve müşteri profili"],
        ["Kimlikli denetim", "Genellikle yok", "AD, Windows, SQL, FortiGate, Palo Alto, VMware, Veeam, NAS, M365"],
        ["AI çıktısı", "Yok veya serbest metin", "Strict JSON schema, attack timeline, businessImpact, priorityActions"],
        ["Raporlama", "Teknik liste", "HTML sunum, PDF, CSV/Excel, yönetici özeti, teknik kanıt defteri"],
        ["Aksiyon", "Yorum kullanıcıya kalır", "Platforma özel komut/click-path ve doğrulama yöntemi"],
      ],
    },
    gallery: {
      title: "Ürünü *gerçek ekranlarla* görün",
      text: "AfnRiskScan çıktıları sadece pazarlama mockup'ı değildir. Aşağıdaki görseller gerçek rapor, sunum ve terminal/console çıktılarından alınmıştır.",
      items: [
        { title: "HTML sunum raporu", desc: "Yönetici özeti, güvenlik skoru, attack timeline ve ilk aksiyonları gösterir.", src: "/screenshots/afnriskscan-presentation-html.png", alt: "AfnRiskScan HTML sunum raporu" },
        { title: "Teknik bulgu raporu", desc: "Severity kartları, bulgu listesi, etkilenen varlık ve açık port tablosu.", src: "/screenshots/afnriskscan-report-tr.png", alt: "AfnRiskScan teknik rapor ekranı" },
        { title: "Console görünümü", desc: "Tarama ve rapor üretim akışındaki operasyonel çıktıları gösterir.", src: "/screenshots/afnriskscan-console.png", alt: "AfnRiskScan console ekranı" },
      ],
    },
    demoFlow: {
      title: "3 dakikada *demo akışı*",
      text: "Bir IT ekibinin ürünü ilk gördüğünde anlaması gereken ana yol basittir: kapsamı belirle, denetimi çalıştır, AI ile yorumlat, raporu paylaş.",
      steps: [
        ["01", "Kapsam", "IP/CIDR, domain, dış yüzey, AD/M365/firewall/backup kapsamı ve müşteri profili girilir."],
        ["02", "Denetim", "Keşif, kimlikli audit ve pasif kontroller yetkili kapsamda çalışır."],
        ["03", "AI analiz", "Evidence bundle, structured output kurallarıyla iş etkisi ve aksiyona çevrilir."],
        ["04", "Rapor", "HTML sunum, teknik rapor, PDF ve CSV/Excel çıktıları paylaşılır."],
      ],
    },
    community: {
      eyebrow: "Ücretsiz deneme yolu",
      title: "AfnRiskScan CE ile *ilk taramayı* GitHub üzerinden deneyin",
      text: "Community Edition, yetkili olduğunuz ağlarda hızlı ön değerlendirme yapmak için yayınlanan ücretsiz sürümdür. Pro platformun yerine geçmez; IT ekibine AfnRiskScan yaklaşımını, rapor formatını ve temel risk görünürlüğünü kısa sürede gösterir.",
      githubLabel: "GitHub'da CE sürümünü aç",
      githubUrl: "https://github.com/Afn-Teknoloji/AfnRiskScan-CE",
      commandLabel: "PowerShell 7 ile örnek çalıştırma",
      command: "pwsh -ExecutionPolicy Bypass -File .\\AfnRiskScan.ps1",
      note: "Yalnızca açık yetki verilen sistemlerde kullanılmalıdır. CE çıktıları HTML ve CSV rapor üretir; kurumsal derin denetim için Pro demo önerilir.",
      ceItems: [
        "Ping sweep ile ağ keşfi",
        "Top 100 / Top 1000 / özel port taraması",
        "Servis tahmini ve banner grab",
        "8 yerel Windows güvenlik kontrolü",
        "Türkçe / İngilizce HTML ve CSV rapor",
        "MIT lisanslı açık kaynak kullanım",
      ],
      proItems: [
        "30 kimlikli audit modülü",
        "68+ güvenlik kontrol ailesi",
        "Active Directory, M365, firewall ve Veeam denetimleri",
        "AI destekli yönetici raporu ve çözüm adımları",
      ],
    },
    useCases: {
      title: "Sektöre göre *kullanım senaryoları*",
      text: "AfnRiskScan farklı kurum tiplerinde aynı soruyu cevaplar: En kritik varlıklarımda hangi kanıtlı riskler var ve önce neyi kapatmalıyım?",
      items: [
        ["MSP / danışman", "Birden fazla müşteri için hızlı kapsam, tekrarlanabilir rapor ve yöneticiye hazır çıktı."],
        ["Üretim", "Firewall, endüstriyel protokol, kamera, switch ve backup risklerini birlikte görme."],
        ["Finans", "MFA, privileged identity, logging, dış yüzey ve veri riski önceliklendirmesi."],
        ["Sağlık", "Eski Windows, geniş paylaşım, NAS, printer ve medikal network segment risklerini görünür kılma."],
        ["Kamu / belediye", "Dağınık lokasyonlarda dış yüzey, e-posta güvenliği, AD ve yedekleme duruşunu raporlama."],
        ["Holding", "Farklı şirket ve ağ segmentlerinde ortak risk dilini standartlaştırma."],
      ],
    },
    seoHub: {
      title: "Google'da aranan *çözüm başlıkları*",
      text: "Bu sayfalar menüyü kalabalıklaştırmadan, arama yapan IT ekiplerinin gerçek ihtiyacına göre hazırlanmıştır.",
      links: [
        ["/zafiyet-tarama", "Kurumsal zafiyet tarama"],
        ["/ic-ag-tarama", "İç ağ tarama"],
        ["/dis-yuzey-analizi", "Dış yüzey analizi"],
        ["/kurumsal-risk-analizi", "Kurumsal risk analizi"],
        ["/siber-risk-raporu", "Siber risk raporu"],
        ["/ornek-rapor", "Siber risk raporu örneği"],
        ["/afnriskscan-ce", "Ücretsiz zafiyet tarama aracı"],
        ["/ai-destekli-zafiyet-raporu", "AI destekli zafiyet raporu"],
        ["/active-directory-risk-analizi", "Active Directory risk analizi"],
        ["/m365-guvenlik-denetimi", "Microsoft 365 güvenlik denetimi"],
        ["/firewall-audit", "Firewall audit"],
        ["/veeam-yedekleme-denetimi", "Veeam yedekleme denetimi"],
        ["/nas-guvenlik-denetimi", "NAS güvenlik denetimi"],
        ["/smb-rdp-guvenlik-taramasi", "SMB / RDP güvenlik taraması"],
      ],
    },
    modules: {
      title: "Cihaz ailelerine göre *derin denetim*",
      text: "Modül kapsamı, README ve cihaz risk kataloğundaki güncel tabloya göre genişletildi.",
      items: [
        { icon: "shield", title: "AD / Windows / M365", desc: "Kerberoasting, AS-REP, delegation, stale account, local admin, macro policy, Graph API ve Conditional Access kontrolleri.", bullets: ["Domain admin görünürlüğü", "MFA ve legacy auth", "Hardening gap analizi"] },
        { icon: "globe", title: "Firewall / UTM", desc: "FortiGate, Palo Alto, MikroTik ve generic firewall auditleriyle yönetim yüzeyi ve policy riski ortaya çıkar.", bullets: ["Firmware ve CVE eşleşmesi", "Trusted source ve admin exposure", "SSL-VPN ve rule posture"] },
        { icon: "cpu", title: "VMware / Hyper-V / Veeam", desc: "Hypervisor ve yedekleme katmanında lockdown, snapshot, syslog, encryption, immutability ve backup freshness sinyalleri.", bullets: ["ESXi/vCenter hardening", "Backup recovery readiness", "Privileged backup admin riski"] },
        { icon: "network", title: "NAS / Switch / Kamera / VoIP", desc: "Synology, QNAP, switch SSH, printer, IP camera, SIP ve test/dev exposure kontrolleriyle unutulan yüzeyleri görünür kılar.", bullets: ["Guest/public share riski", "Management plane görünürlüğü", "RTSP/ONVIF ve SIP sinyalleri"] },
        { icon: "key", title: "SQL / Database", desc: "SQL authenticated audit ve passive exposure ile mixed mode, sa, xp_cmdshell, TLS ve privilege mapping kontrolleri.", bullets: ["Dangerous feature review", "Encryption posture", "Service account korelasyonu"] },
        { icon: "chart", title: "DNS / Mail / Web", desc: "Email security, DNS health, TLS sertifika, web header, cookie ve subdomain bulgularını iş etkisine bağlar.", bullets: ["SPF/DKIM/DMARC posture", "TLS ve certificate hygiene", "Web security headers"] },
      ] as Module[],
    },
    controls: {
      title: "*68+ güvenlik kontrolü* tek tek görünür",
      text: "Bu liste uygulamanın mevcut audit, passive security, external surface, Microsoft 365 ve raporlama kabiliyetlerinden derlenmiştir. Sitede olmayan kontrol varmış gibi göstermiyoruz.",
      groups: [
        ["AD ve Kimlik", ["Kerberoasting sinyalleri", "AS-REP roasting sinyalleri", "Unconstrained delegation", "Stale domain admin hesapları", "Stale computer accounts", "Nested group path analizi", "Domain admin envanteri", "Account lockout threshold", "Minimum parola uzunluğu", "KRBTGT yaş kontrolü", "Anonymous LDAP bind", "GPP cpassword tespiti"]],
        ["Windows ve Endpoint", ["WMI OS/hotfix görünürlüğü", "Local admin inventory", "Everyone erişimli share", "RDP NLA kontrolü", "WDigest cleartext riski", "PowerShell logging", "Process command-line logging", "LSA Protection RunAsPPL", "Credential Guard", "Office macro policy"]],
        ["Microsoft 365", ["Secure Score görünürlüğü", "MFA enforcement", "Conditional Access", "Legacy authentication", "Global admin sayısı", "Mailbox audit", "Risk-based sign-in policy", "Guest/sharing posture"]],
        ["Firewall ve Network", ["FortiGate firmware/CVE", "FortiGate SSL-VPN posture", "Firewall admin exposure", "Trusted host/source restriction", "Riskli policy/rule kalıpları", "Palo Alto audit", "MikroTik audit", "Generic firewall management", "Telnet management exposure", "SNMP community riski"]],
        ["VMware, Veeam ve Storage", ["VMware version/CVE", "ESXi SSH durumu", "ESXi lockdown mode", "Snapshot riski", "NTP/syslog posture", "Hyper-V audit", "Veeam encryption", "Veeam immutability", "Offsite backup copy", "Failed backup jobs", "Backup freshness", "NAS guest/public share"]],
        ["Web, DNS ve Dış Yüzey", ["DNS zone transfer", "SPF kaydı", "DKIM kaydı", "DMARC policy", "MTA-STS", "TLS-RPT", "TLS 1.0/1.1", "Expired certificate", "Self-signed certificate", "Weak signature algorithm", "HTTP security headers", "Server banner disclosure", "X-Powered-By disclosure", "Sensitive path discovery", "External port exposure", "Subdomain discovery"]],
        ["Pasif Exposure", ["Anonymous FTP", "SMBv1", "SMB null session", "MS17-010 sinyali", "Default credential sinyalleri", "Banner to CVE matching", "IP camera CVE", "RTSP/ONVIF yüzeyi", "VoIP/SIP exposure", "Industrial protocol exposure", "Docker daemon 2375", "Kubernetes API exposure", "Portainer exposure", "Database exposure"]],
      ],
    },
    ai: {
      title: "AI yalnızca özet yazmaz, *kanıtları aksiyona çevirir*",
      text:
        "AfnRiskScan, Claude, OpenAI Direct ve OpenAI Backend modlarıyla çalışır. Backend yolunda API anahtarı masaüstü istemcide tutulmaz; WPF uygulaması ayarlardaki backend adresine sistem prompt'u ve evidence bundle prompt'unu gönderir. Backend, OpenAI Responses API ile strict JSON schema çıktısı ister.",
      bullets: ["Executive summary ve saldırı anlatıları", "Riskleri iş etkisine ve sömürülebilirlik durumuna göre sıralama", "Teknik ekip için kanıt ve düzeltme adımları", "Parser dostu structured output"],
      previewTitle: "AI rapor önizlemesi",
      preview:
        "Ortamda 42 varlık, 6 kritik ve 14 yüksek bulgu var. En acil zincir: internetten erişilebilir firewall yönetimi, MFA eksiği olan ayrıcalıklı hesaplar ve geniş izinli finans paylaşımı.",
      pipeline: [
        {
          title: "AI'a gönderilen kanıt paketi",
          items: ["Müşteri profili, sektör ve kritik varlık notları", "İç ağ taraması, dış yüzey ve varsa M365 audit sonuçları", "Bulgular, audit kayıtları ve coverage gap bilgileri", "IP, servis, cihaz ailesi, şiddet ve kanıt bağlamı"],
        },
        {
          title: "AI'ın uyguladığı kurallar",
          items: ["Geçerli JSON dışında çıktı üretmemesi istenir", "Versiyon/kanıt yoksa CVE uydurmaması istenir", "Eksik kapsamları missingEvidence alanında belirtir", "Sektör, kritik varlık ve exploitability sinyallerini birlikte değerlendirir"],
        },
        {
          title: "Üretilen profesyonel çıktılar",
          items: ["executiveSummary ve securityScoreCommentary", "businessImpact, topRisks ve assetAnalyses", "attackScenarios, attackTimeline ve whatIfIgnored", "priorityActions ve missingEvidence"],
        },
        {
          title: "Çözüm detay seviyesi",
          items: ["PowerShell, FortiGate CLI veya Entra ID click-path örnekleri", "Hangi platformda hangi ayarın değişeceği", "Düzeltmenin nasıl doğrulanacağı", "Teknik ekip ve yönetim için ayrı okunabilirlik"],
        },
      ],
    },
    reporting: {
      title: "Raporlama sadece *PDF çıktısı değildir*",
      text:
        "AfnRiskScan raporu, bir tarama listesinden çok karar dosyası gibi tasarlanır. Teknik ekip hangi sistemi düzelteceğini görürken yönetim, risk zincirini, iş etkisini ve öncelik sırasını aynı raporda okuyabilir.",
      items: [
        {
          title: "Yönetici anlatısı",
          desc: "Kritik risk zincirleri, saldırı senaryoları, iş etkisi ve düzeltilmezse oluşacak sonuçlar sade bir yönetim diliyle sunulur.",
        },
        {
          title: "Teknik kanıt defteri",
          desc: "Her bulgu; varlık, port/servis, audit kaydı, kanıt, şiddet, önerilen aksiyon ve doğrulama yöntemiyle izlenebilir hale gelir.",
        },
        {
          title: "HTML / PDF / CSV-Excel",
          desc: "Sunum odaklı HTML rapor, paylaşılabilir PDF ve operasyon ekipleri için tablo bazlı CSV/Excel çıktıları aynı değerlendirmeden üretilebilir.",
        },
        {
          title: "Trend ve geçmiş",
          desc: "Tarama geçmişi ve trend çıktılarıyla riskin zaman içinde azalıp azalmadığı, hangi kontrol ailelerinin iyileştiği takip edilebilir.",
        },
      ],
    },
    media: {
      title: "Gerçek *HTML sunum raporu*",
      text:
        "Aşağıdaki görsel, AfnRiskScan tarafından üretilen gerçek HTML sunum raporundan alınmıştır. Örnek rapor; iç ağ, dış yüzey, güvenlik skoru, yönetici özeti, attack timeline, öncelikli aksiyonlar ve varlık bazlı bulguları tek sunum dosyasında birleştirir.",
      screenshot: "/screenshots/afnriskscan-presentation-html.png",
      video: "/media/afnriskscan-demo-tr.mp4",
      reportUrl: "/reports/afn-presentation-sample.html",
      alt: "AfnRiskScan HTML sunum raporu ekran görüntüsü",
      imageLabel: "Gerçek HTML sunum raporu",
      videoLabel: "Kısa demo videosu",
      openLabel: "Örnek HTML raporu aç",
      points: ["İç ağ ve dış yüzey tek raporda", "Genel skor, kritik/yüksek/orta dağılımı", "Yönetici özeti ve attack timeline", "İlk öncelikli aksiyonlar ve varlık bazlı kanıtlar"],
    },
    settings: {
      title: "Ayarlar ve *güvenli çalışma modeli*",
      text:
        "Ürün; yetkili kapsam, müşteri profili, platform hesapları ve AI backend ayarlarını ayrı ele alır. Böylece rapor sadece teknik bulgu değil, denetimin nerede güçlü kaldığını ve nerede kanıt eksikliği olduğunu da gösterir.",
      items: [
        ["Kapsam", "IP/CIDR, domain, dış yüzey ve audit yapılacak platformlar açıkça belirlenir."],
        ["Müşteri profili", "Sektör, kritik varlıklar ve iş bağlamı AI önceliklendirmesinde kullanılır."],
        ["Credential kapsamı", "Kimlikli audit yalnızca yetki verilen platformlarda ve izinli hesaplarla çalışır."],
        ["AI backend", "Backend URL ayarıyla analiz servisine gidilir; model ve API anahtarı backend konfigürasyonunda yönetilir."],
        ["Coverage gap", "Toplanamayan veya kapsam dışı kalan kanıtlar raporda eksik kanıt olarak görünür."],
      ],
    },
    architecture: {
      title: "Teknik *mimari akış*",
      text: "AfnRiskScan, keşiften rapora kadar her adımı kanıt üretmek için kurgular. Bu yüzden çıktı yalnızca tarama sonucu değil, doğrulanabilir risk dosyasıdır.",
      items: [
        ["01", "Discovery", "IP/CIDR, AD seed, TCP fallback, servis ve cihaz ailesi görünürlüğü."],
        ["02", "Authenticated Audit", "AD, Windows, SQL, firewall, M365, VMware, Veeam ve NAS için yetkili denetimler."],
        ["03", "Passive Checks", "SMBv1, RDP NLA, TLS, DNS, mail, kamera, container ve exposure sinyalleri."],
        ["04", "Evidence Bundle", "Bulgu, varlık, kanıt, müşteri profili, coverage gap ve iş bağlamı birleştirilir."],
        ["05", "AI Analysis", "Strict JSON, attack timeline, businessImpact, priorityActions ve missingEvidence çıktıları."],
        ["06", "Executive Report", "Yönetici özeti, teknik kanıt, aksiyon planı, PDF/HTML/CSV ve trend çıktısı."],
      ],
    },
    workflow: {
      title: "Tarama *pipeline'ı*",
      text: "Ürün akışı dokümanlardaki güncel mimariyle bire bir eşleştirildi.",
      items: [
        ["01", "Keşif", "IP/CIDR, AD seed ve müşteri profili ile varlıklar bulunur."],
        ["02", "Sınıflandırma", "Port, servis, banner, vendor ve profil sinyalleriyle cihaz ailesi belirlenir."],
        ["03", "Audit", "Kimlikli ve pasif modüller yetkili kapsamda çalıştırılır."],
        ["04", "Risk motoru", "Bulgular kural tabanlı risk motorunda kanıt ve şiddetle birleşir."],
        ["05", "AI + rapor", "Yönetici özeti, teknik rapor, HTML/PDF/CSV ve trend çıktıları üretilir."],
      ],
    },
    about: {
      title: "AFN Teknoloji tarafından geliştirilen *yerli siber denetim ürünü*",
      text:
        "AFN Teknoloji, kurumsal altyapı, güvenlik, yedekleme, Microsoft ekosistemi ve danışmanlık deneyimini AfnRiskScan ürününe taşır. Amaç; teknik bulguyu anlaşılır, kanıtlı ve aksiyona dönük hale getirmektir.",
      points: ["Türkiye'deki kurumların gerçek altyapı ihtiyaçlarına göre tasarlandı", "Yetkili ve kontrollü denetim modeliyle çalışır", "Saha deneyimiyle raporlama dilini birleştirir"],
    },
    cta: {
      title: "Ortam riskinizi *birlikte netleştirelim*",
      text: "Demo talep edin; hangi modüllerin ağınız, firewall, AD, M365 ve yedekleme katmanınız için değer ürettiğini birlikte gösterelim.",
      button: "Ücretsiz Demo Talep Et",
    },
    contact: {
      title: "*İletişim*",
      text: "AfnRiskScan demosu, kurulum, lisanslama veya raporlama soruları için AFN Teknoloji ekibiyle iletişime geçebilirsiniz.",
      details: [
        { icon: "building", label: "Şirket", value: "AFN Teknoloji Bilişim Destek ve Danışmanlık Hizmetleri Tic. Ltd. Şti." },
        { icon: "pin", label: "Adres", value: "Zümrütevler Mah. Hanımeli Cad. Tuna İş Merkezi No:13 K:3 D:6\nMaltepe / İstanbul 34852" },
        { icon: "phone", label: "Telefon", value: "+90 216 572 50 40" },
        { icon: "mail", label: "E-posta", value: "satis@afnteknoloji.com" },
        { icon: "globe", label: "Web", value: "afnteknoloji.com / zafiyettarama.com.tr" },
      ],
      labels: { name: "Ad Soyad *", company: "Şirket *", email: "İş E-postası *", phone: "Telefon", organizationType: "Kurum Tipi", assetCount: "Yaklaşık Cihaz Sayısı", modules: "İlgilenilen Modüller", triedCe: "CE Denendi mi?", message: "Mesaj" },
      placeholders: { name: "Adınız Soyadınız", company: "Şirket adı", email: "ornek@sirket.com", phone: "+90 5XX XXX XX XX", organizationType: "MSP, üretim, finans, kamu...", assetCount: "Örn. 50-250 cihaz", modules: "AD, M365, firewall, Veeam, dış yüzey...", triedCe: "Evet / Hayır / Planlıyoruz", message: "İncelemek istediğiniz ağ, domain veya platform hakkında kısa bilgi." },
      submit: "Demo Talep Et",
      sending: "Gönderiliyor...",
      sentTitle: "Mesajınız iletildi",
      sentText: "Ekibimiz en kısa sürede size dönüş yapacak.",
      error: "Gönderim başarısız oldu. Lütfen satis@afnteknoloji.com adresine yazın.",
    },
    faq: {
      title: "Sık sorulan *sorular*",
      text: "Satın alma veya demo öncesi IT ekiplerinin en çok sorduğu konuları netleştirdik.",
      items: [
        ["AfnRiskScan yetkisiz tarama için mi kullanılır?", "Hayır. Ürün yalnızca açık yetki verilen kurumsal sistemlerde ve onaylı kapsamda kullanılmalıdır."],
        ["AI'a ne gönderilir?", "Evidence bundle yaklaşımıyla müşteri profili, bulgular, audit kayıtları, iç/dış yüzey sonuçları ve coverage gap bilgileri gönderilebilir."],
        ["API anahtarı masaüstü istemcide tutulur mu?", "Backend modunda API anahtarı WPF istemcide tutulmaz; analiz ayarlanan backend URL üzerinden çalışır."],
        ["Rapor PDF olur mu?", "Evet. HTML sunum raporu tarayıcıda açılıp PDF olarak yazdırılabilir; ayrıca teknik ve tablo bazlı çıktılar desteklenir."],
        ["Credential kullanımı nasıl yönetilir?", "Kimlikli audit yalnızca yetki verilen platformlarda ve izinli hesaplarla çalıştırılacak şekilde planlanır."],
        ["CE ile Pro arasındaki fark nedir?", "CE temel keşif, port tarama, 8 Windows kontrolü ve HTML/CSV rapor üretir. Pro; AD, M365, firewall, Veeam, VMware, NAS, 68+ kontrol ve AI destekli yönetici raporu gibi kurumsal derin denetimleri kapsar."],
        ["AI'a hangi veri gider?", "Yetkili kapsamda toplanan bulgu, kanıt, müşteri profili ve coverage gap bilgisi gönderilebilir. Kanıt yoksa CVE uydurmama ve eksik kapsamı belirtme kuralları uygulanır."],
        ["Offline kullanım mümkün mü?", "Keşif ve bazı yerel denetim akışları internet olmadan değerlendirilebilir; M365, dış yüzey, güncel CVE/AI ve e-posta teslimi gibi akışlar bağlantı veya backend gerektirebilir."],
      ],
    },
    footer: "2026 AFN Teknoloji. AfnRiskScan yalnızca açık yetki verilen sistemlerde kullanılmalıdır.",
  },
  en: {
    lang: "en",
    switchHref: "/",
    switchLabel: "TR",
    navGroups: [
      {
        label: "Risk Assessment",
        items: [
          { href: "#positioning", label: "Why Different?" },
          { href: "#features", label: "Capabilities" },
          { href: "#modules", label: "Module Coverage" },
          { href: "#controls", label: "68+ Controls" },
        ],
      },
      {
        label: "Platform",
        items: [
          { href: "#demo-flow", label: "Demo Flow" },
          { href: "#use-cases", label: "Use Cases" },
          { href: "#screens", label: "Product Screens" },
          { href: "#comparison", label: "Comparison" },
        ],
      },
      {
        label: "Reporting",
        items: [
          { href: "#ai", label: "AI Analysis" },
          { href: "#reporting", label: "Report Model" },
          { href: "#report-screen", label: "Sample HTML Report" },
        ],
      },
      {
        label: "Resources",
        items: [
          { href: "#community-edition", label: "CE Trial" },
          { href: "#faq", label: "FAQ" },
          { href: "/zafiyet-tarama", label: "Vulnerability Scan" },
          { href: "/m365-guvenlik-denetimi", label: "M365 Review" },
          { href: "/firewall-audit", label: "Firewall Audit" },
        ],
      },
      {
        label: "Company",
        items: [
          { href: "#about", label: "About" },
          { href: "#contact", label: "Contact" },
        ],
      },
    ],
    hero: {
      title: "AfnRiskScan",
      subtitle: "See real enterprise risk across your network in one platform.",
      text:
        "AfnRiskScan runs on Windows and brings internal discovery, 30 authenticated audit modules, 20 passive security checks, external attack-surface analysis, Microsoft 365 review, and AI-assisted reporting into one assessment flow.",
      primary: "Request Demo",
      secondary: "Explore Modules",
      slides: [
        {
          label: "Visibility",
          kicker: "Enterprise coverage",
          title: "Never say “we did not know” in the next audit.",
          text: "AfnRiskScan makes real risk visible across internal network, external surface, AD, M365, firewall, and backup layers in one assessment flow.",
          visual: "map",
          risks: ["Internet-facing firewall admin", "Privileged accounts without MFA", "Broad critical share permissions", "Backup immutability gap"],
          scanLines: ["Board-ready: security score + critical risk chain", "Evidence: IP, service, asset family, audit record", "Coverage: internal network + external surface + M365", "Outcome: what is risky, why it matters, how to fix it"],
          badges: [
            { value: "51/100", label: "Security score" },
            { value: "4", label: "Coverage layers" },
          ],
        },
        {
          label: "Audit",
          kicker: "Authenticated checks",
          title: "Not ports only; AD, M365, firewall, and backup evidence.",
          text: "With 30 authenticated audit modules and 68+ control families, security gaps normally checked in separate tools are combined in one report.",
          visual: "audit",
          risks: ["Kerberoasting / delegation signals", "Legacy auth and Conditional Access gaps", "FortiGate trusted host gaps", "Veeam encryption / offsite gap"],
          scanLines: ["Authenticated audit: AD, Windows, SQL, FortiGate", "Cloud posture: M365 MFA, legacy auth, Secure Score", "Backup posture: Veeam freshness, encryption, immutability", "Passive checks: SMBv1, RDP NLA, TLS, DNS, camera"],
          badges: [
            { value: "30", label: "Auth modules" },
            { value: "68+", label: "Control families" },
          ],
        },
        {
          label: "Action",
          kicker: "AI output",
          title: "Not an AI summary; an actionable remediation plan.",
          text: "Evidence bundles are sent to AI; the output returns executive summary, attack timeline, business impact, priority actions, command/click paths, and verification methods.",
          visual: "ai",
          risks: ["Attack timeline ready", "Priority actions", "Platform-specific remediation", "Missing evidence / coverage gap"],
          scanLines: ["AI input: customer profile + findings + audit logs", "Schema: topRisks, businessImpact, priorityActions", "Rule: do not invent CVEs without evidence", "Fix: PowerShell / FortiGate CLI / Entra click-path"],
          badges: [
            { value: "Strict", label: "JSON schema" },
            { value: "3", label: "Output layers" },
          ],
        },
        {
          label: "Report",
          kicker: "Executive summary",
          title: "A report that translates technical proof for leadership.",
          text: "HTML presentation reports, PDF, CSV/Excel, history, and trend outputs connect executive decisions and technical remediation in one file.",
          visual: "report",
          risks: ["51/100 security score", "12 critical merged findings", "Attack timeline view", "Asset-level evidence book"],
          scanLines: ["Presentation report: executive summary + score", "Technical report: asset, port, service, evidence", "Exports: HTML, PDF, CSV/Excel", "Trend: improvement tracking across scans"],
          badges: [
            { value: "12", label: "Critical findings" },
            { value: "HTML", label: "Presentation report" },
          ],
        },
      ],
      stats: [
        { value: "68+", label: "Named security controls" },
        { value: "30", label: "Authenticated audit modules" },
        { value: "65,535", label: "Ports per host" },
        { value: ".NET 8", label: "Windows WPF platform" },
      ],
      scanLines: [
        "Discovery: ICMP + TCP fallback + AD seed merge",
        "Authenticated audit: AD, Windows, SQL, FortiGate, Palo Alto, VMware, Veeam",
        "Passive checks: SMBv1, RDP NLA, TLS, DNS, mail, SIP, camera, container",
        "AI backend: Responses API + strict JSON schema",
      ],
      risks: ["FortiGate admin exposure", "Privileged MFA gap", "Public NAS share", "Veeam immutability gap"],
    },
    trustStrip: {
      items: [
        { label: "Authorized scope", detail: "Approved systems only" },
        { label: "AFN Teknoloji", detail: "Turkish enterprise product" },
        { label: "Evidence-first", detail: "No invented CVEs, transparent gaps" },
      ],
    },
    proof: {
      title: "Real *remediation output* from the platform",
      text: "Sample findings ship in production reports with platform-specific commands, CLI steps, or Entra click-paths. Expand a card to see an example fix.",
      findings: [
        {
          severity: "CRIT" as const,
          title: "Privileged accounts without MFA",
          remediation: "# Post Entra / AD audit example\nGet-MgUser -All | Where-Object { $_.StrongAuthenticationMethods.Count -eq 0 }",
          verify: "After MFA enforcement, the list should be empty or limited to approved exceptions.",
        },
        {
          severity: "HIGH" as const,
          title: "Weak FortiGate management trusthost restrictions",
          remediation: "config system admin\n  edit admin\n    set trusthost1 10.0.0.0/8\n  next\nend",
          verify: "GUI/SSH access should only be possible from defined subnets.",
        },
        {
          severity: "HIGH" as const,
          title: "Veeam immutability or offsite backup gap",
          remediation: "# Validate repository immutability and copy jobs\nGet-VBRBackupRepository | Select Name, IsImmutabilityEnabled",
          verify: "Critical jobs should show immutability and a secondary copy enabled.",
        },
      ],
    },
    reportEmbed: {
      title: "Live sample HTML presentation report preview",
      openLabel: "Open full screen",
    },
    features: {
      title: "Not just a scanner. A *proof-driven* risk platform.",
      text:
        "The site now mirrors the actual product architecture: AfnRiskScan discovers assets, gathers evidence, creates risk context, and converts technical output into decision-ready reporting.",
      items: [
        { icon: "network", accent: "#38bdf8", title: "Internal discovery", desc: "Builds an asset map with ICMP, TCP fallback, AD seeds, MAC vendor lookup, and service classification." },
        { icon: "key", accent: "#38bdf8", title: "Authenticated audits", desc: "Runs approved checks across AD, Windows, SQL, firewall, hypervisor, backup, and storage layers." },
        { icon: "globe", accent: "#38bdf8", title: "External surface", desc: "Combines DNS, subdomain, web header, TLS, mail posture, and internet port visibility." },
        { icon: "cpu", accent: "#38bdf8", title: "Passive security checks", desc: "Measures SMBv1, RDP NLA, default credentials, banner-to-CVE, and exposure signals without exploit attempts." },
        { icon: "chart", accent: "#38bdf8", title: "Evidence bundles", desc: "Turns findings into reportable packages with IP, device, proof, severity, and business context." },
        { icon: "shield", accent: "#38bdf8", title: "Executive reporting", desc: "Delivers technical reports, HTML presentation reports, PDF, CSV/Excel, and historical scan outputs." },
      ] as Feature[],
    },
    positioning: {
      title: "AfnRiskScan is not an *IP scanner*",
      text:
        "Basic network scanners mostly produce host, port, and banner lists. AfnRiskScan combines that signal with authenticated audits, external surface review, Microsoft 365 checks, passive controls, evidence bundles, AI interpretation, and verifiable action planning.",
      cards: [
        {
          kicker: "Basic scan",
          title: "What is open?",
          body: "An IP range is scanned, ports are listed, and sometimes service banners are shown. The output stays technical and prioritization is often left to the user.",
          points: ["Host and port list", "Limited service context", "Manual interpretation required"],
        },
        {
          kicker: "AfnRiskScan method",
          title: "Why is it risky?",
          body: "Asset family, service, authenticated audit result, passive security signal, external exposure, and customer profile are connected in the same risk record.",
          points: ["Device and service classification", "Authenticated + passive correlation", "Evidence, severity, and coverage gaps"],
        },
        {
          kicker: "Outcome",
          title: "How is it fixed?",
          body: "The AI and reporting layer is structured to produce executive summaries, attack scenarios, prioritized actions, command/click paths, and verification methods.",
          points: ["Prioritized remediation list", "Platform-specific steps", "Post-fix verification"],
        },
      ],
    },
    comparison: {
      title: "How it differs from *classic tools*",
      text: "AfnRiskScan does not stop at raw port lists or isolated vulnerability output. It produces evidence, context, priority, and action inside an authorized assessment scope.",
      columns: ["Capability", "Classic IP scanner", "AfnRiskScan"],
      rows: [
        ["Asset discovery", "Host and port list", "Host, service, asset family, AD seed, MAC vendor, and customer profile"],
        ["Authenticated audit", "Usually absent", "AD, Windows, SQL, FortiGate, Palo Alto, VMware, Veeam, NAS, M365"],
        ["AI output", "None or free-form text", "Strict JSON schema, attack timeline, businessImpact, priorityActions"],
        ["Reporting", "Technical list", "HTML presentation, PDF, CSV/Excel, executive summary, evidence book"],
        ["Action", "Interpretation left to the user", "Platform-specific command/click-path and verification method"],
      ],
    },
    gallery: {
      title: "See the product through *real screens*",
      text: "AfnRiskScan outputs are not marketing-only mockups. These visuals are taken from real report, presentation, and console outputs.",
      items: [
        { title: "HTML presentation report", desc: "Executive summary, security score, attack timeline, and first actions.", src: "/screenshots/afnriskscan-presentation-html.png", alt: "AfnRiskScan HTML presentation report" },
        { title: "Technical findings report", desc: "Severity cards, findings, affected assets, and open ports.", src: "/screenshots/afnriskscan-report-en.png", alt: "AfnRiskScan technical report screen" },
        { title: "Console view", desc: "Operational output from scanning and report generation flow.", src: "/screenshots/afnriskscan-console.png", alt: "AfnRiskScan console screen" },
      ],
    },
    demoFlow: {
      title: "*Demo flow* in 3 minutes",
      text: "The first product journey for IT teams is simple: define scope, run the assessment, let AI interpret the evidence, and share the report.",
      steps: [
        ["01", "Scope", "Define IP/CIDR, domain, external surface, AD/M365/firewall/backup scope, and customer profile."],
        ["02", "Assess", "Discovery, authenticated audits, and passive checks run within the authorized scope."],
        ["03", "AI analysis", "Evidence bundles are converted into business impact and action through structured output rules."],
        ["04", "Report", "HTML presentation, technical report, PDF, and CSV/Excel outputs are shared."],
      ],
    },
    community: {
      eyebrow: "Free trial path",
      title: "Try the *first scan* with AfnRiskScan CE on GitHub",
      text: "Community Edition is the free edition published for quick preliminary assessment on networks you are authorized to test. It does not replace the Pro platform; it helps IT teams experience the AfnRiskScan approach, report format, and baseline risk visibility quickly.",
      githubLabel: "Open CE edition on GitHub",
      githubUrl: "https://github.com/Afn-Teknoloji/AfnRiskScan-CE",
      commandLabel: "Sample run with PowerShell 7",
      command: "pwsh -ExecutionPolicy Bypass -File .\\AfnRiskScan.ps1",
      note: "Use only on systems where you have explicit authorization. CE generates HTML and CSV reports; Pro demo is recommended for enterprise deep assessment.",
      ceItems: [
        "Ping sweep network discovery",
        "Top 100 / Top 1000 / custom port scanning",
        "Service guessing and banner grabbing",
        "8 local Windows security checks",
        "Turkish / English HTML and CSV reports",
        "MIT-licensed open-source usage",
      ],
      proItems: [
        "30 authenticated audit modules",
        "68+ security control families",
        "Active Directory, M365, firewall, and Veeam audits",
        "AI-assisted executive report and remediation steps",
      ],
    },
    useCases: {
      title: "*Use cases* by sector",
      text: "AfnRiskScan answers the same question across different organizations: which evidence-backed risks exist on my critical assets, and what should I fix first?",
      items: [
        ["MSP / consultant", "Fast scoping, repeatable reports, and executive-ready output across multiple customers."],
        ["Manufacturing", "Firewall, industrial protocol, camera, switch, and backup risks in one view."],
        ["Finance", "MFA, privileged identity, logging, external surface, and data-risk prioritization."],
        ["Healthcare", "Legacy Windows, broad shares, NAS, printer, and segmented network risk visibility."],
        ["Public sector", "External surface, email security, AD, and backup posture across distributed locations."],
        ["Holding", "Standardized risk language across different companies and network segments."],
      ],
    },
    seoHub: {
      title: "Search-focused *solution pages*",
      text: "These pages are designed for real search intent without making the main navigation crowded.",
      links: [
        ["/zafiyet-tarama", "Enterprise vulnerability scanning"],
        ["/ic-ag-tarama", "Internal network scan"],
        ["/dis-yuzey-analizi", "External surface analysis"],
        ["/kurumsal-risk-analizi", "Enterprise cyber risk analysis"],
        ["/siber-risk-raporu", "Cyber risk report"],
        ["/ornek-rapor", "Sample cyber risk report"],
        ["/afnriskscan-ce", "Free vulnerability scanner"],
        ["/ai-destekli-zafiyet-raporu", "AI-assisted vulnerability report"],
        ["/active-directory-risk-analizi", "Active Directory risk analysis"],
        ["/m365-guvenlik-denetimi", "Microsoft 365 security review"],
        ["/firewall-audit", "Firewall audit"],
        ["/veeam-yedekleme-denetimi", "Veeam backup security review"],
        ["/nas-guvenlik-denetimi", "NAS security review"],
        ["/smb-rdp-guvenlik-taramasi", "SMB / RDP security scan"],
      ],
    },
    modules: {
      title: "Deep checks by *device family*",
      text: "Module coverage is aligned with the current README and device risk catalog.",
      items: [
        { icon: "shield", title: "AD / Windows / M365", desc: "Kerberoasting, AS-REP, delegation, stale accounts, local admins, macro policy, Graph API, and Conditional Access checks.", bullets: ["Domain admin visibility", "MFA and legacy auth", "Hardening gap analysis"] },
        { icon: "globe", title: "Firewall / UTM", desc: "FortiGate, Palo Alto, MikroTik, and generic firewall audits expose management-plane and policy risk.", bullets: ["Firmware and CVE alignment", "Trusted source and admin exposure", "SSL-VPN and rule posture"] },
        { icon: "cpu", title: "VMware / Hyper-V / Veeam", desc: "Hypervisor and backup checks cover lockdown, snapshots, syslog, encryption, immutability, and backup freshness.", bullets: ["ESXi/vCenter hardening", "Backup recovery readiness", "Privileged backup admin risk"] },
        { icon: "network", title: "NAS / Switch / Camera / VoIP", desc: "Synology, QNAP, switch SSH, printer, IP camera, SIP, and test/dev exposure checks reveal forgotten surfaces.", bullets: ["Guest/public share risk", "Management-plane visibility", "RTSP/ONVIF and SIP signals"] },
        { icon: "key", title: "SQL / Database", desc: "SQL authenticated audit and passive exposure review mixed mode, sa, xp_cmdshell, TLS, and privilege mapping.", bullets: ["Dangerous feature review", "Encryption posture", "Service account correlation"] },
        { icon: "chart", title: "DNS / Mail / Web", desc: "Email security, DNS health, TLS certificates, web headers, cookies, and subdomains are tied to business impact.", bullets: ["SPF/DKIM/DMARC posture", "TLS and certificate hygiene", "Web security headers"] },
      ] as Module[],
    },
    controls: {
      title: "*68+ security controls* listed one by one",
      text: "This list is derived from the current audit, passive security, external surface, Microsoft 365, and reporting capabilities. We do not show controls or references that are not present in the product.",
      groups: [
        ["AD and Identity", ["Kerberoasting signals", "AS-REP roasting signals", "Unconstrained delegation", "Stale domain admin accounts", "Stale computer accounts", "Nested group path analysis", "Domain admin inventory", "Account lockout threshold", "Minimum password length", "KRBTGT age check", "Anonymous LDAP bind", "GPP cpassword detection"]],
        ["Windows and Endpoint", ["WMI OS/hotfix visibility", "Local admin inventory", "Everyone-accessible shares", "RDP NLA check", "WDigest cleartext risk", "PowerShell logging", "Process command-line logging", "LSA Protection RunAsPPL", "Credential Guard", "Office macro policy"]],
        ["Microsoft 365", ["Secure Score visibility", "MFA enforcement", "Conditional Access", "Legacy authentication", "Global admin count", "Mailbox audit", "Risk-based sign-in policy", "Guest/sharing posture"]],
        ["Firewall and Network", ["FortiGate firmware/CVE", "FortiGate SSL-VPN posture", "Firewall admin exposure", "Trusted host/source restriction", "Risky policy/rule patterns", "Palo Alto audit", "MikroTik audit", "Generic firewall management", "Telnet management exposure", "SNMP community risk"]],
        ["VMware, Veeam and Storage", ["VMware version/CVE", "ESXi SSH status", "ESXi lockdown mode", "Snapshot risk", "NTP/syslog posture", "Hyper-V audit", "Veeam encryption", "Veeam immutability", "Offsite backup copy", "Failed backup jobs", "Backup freshness", "NAS guest/public share"]],
        ["Web, DNS and External Surface", ["DNS zone transfer", "SPF record", "DKIM record", "DMARC policy", "MTA-STS", "TLS-RPT", "TLS 1.0/1.1", "Expired certificate", "Self-signed certificate", "Weak signature algorithm", "HTTP security headers", "Server banner disclosure", "X-Powered-By disclosure", "Sensitive path discovery", "External port exposure", "Subdomain discovery"]],
        ["Passive Exposure", ["Anonymous FTP", "SMBv1", "SMB null session", "MS17-010 signal", "Default credential signals", "Banner-to-CVE matching", "IP camera CVE", "RTSP/ONVIF surface", "VoIP/SIP exposure", "Industrial protocol exposure", "Docker daemon 2375", "Kubernetes API exposure", "Portainer exposure", "Database exposure"]],
      ],
    },
    ai: {
      title: "AI does more than summarize; it *turns evidence into action*",
      text:
        "AfnRiskScan supports Claude, OpenAI Direct, and OpenAI Backend modes. On the backend path, the API key is not held by the desktop client; the WPF application sends the system prompt and evidence-bundle prompt to the configured backend URL. The backend requests strict JSON schema output through the OpenAI Responses API.",
      bullets: ["Executive summaries and attack narratives", "Risk ranking by exploitability and business impact", "Evidence and remediation steps for technical teams", "Parser-friendly structured output"],
      previewTitle: "AI report preview",
      preview:
        "The environment has 42 assets, 6 critical findings, and 14 high findings. The most urgent chain is internet-reachable firewall administration, privileged identity MFA gaps, and a broadly accessible finance share.",
      pipeline: [
        {
          title: "Evidence sent to AI",
          items: ["Customer profile, industry, and critical asset notes", "Internal scan, external surface, and M365 audit results when available", "Findings, audit records, and coverage gaps", "IP, service, asset family, severity, and proof context"],
        },
        {
          title: "Rules applied by AI",
          items: ["Return valid JSON only", "Do not invent CVEs without version or evidence", "Reflect missing scope in missingEvidence", "Prioritize by industry, critical assets, and exploitability"],
        },
        {
          title: "Professional outputs",
          items: ["executiveSummary and securityScoreCommentary", "businessImpact, topRisks, and assetAnalyses", "attackScenarios, attackTimeline, and whatIfIgnored", "priorityActions and missingEvidence"],
        },
        {
          title: "Remediation depth",
          items: ["PowerShell, FortiGate CLI, or Entra ID click-path examples", "Which setting changes on which platform", "How remediation is verified", "Separate readability for executives and technical teams"],
        },
      ],
    },
    reporting: {
      title: "Reporting is more than a *PDF export*",
      text:
        "AfnRiskScan reports are designed as decision files rather than scan dumps. Technical teams see exactly what to fix while leadership can read the risk chain, business impact, and priority order in the same assessment.",
      items: [
        {
          title: "Executive narrative",
          desc: "Critical risk chains, attack scenarios, business impact, and what-if-ignored outcomes are presented in clear management language.",
        },
        {
          title: "Technical evidence book",
          desc: "Each finding can be tied to asset, port/service, audit record, proof, severity, recommended action, and verification method.",
        },
        {
          title: "HTML / PDF / CSV-Excel",
          desc: "Presentation-oriented HTML, shareable PDF, and table-based CSV/Excel outputs for operations teams can be generated from the same assessment.",
        },
        {
          title: "History and trends",
          desc: "Scan history and trend outputs help track whether risk decreases over time and which control families improve.",
        },
      ],
    },
    media: {
      title: "Real *HTML presentation report*",
      text:
        "The image below is captured from a real HTML presentation report generated by AfnRiskScan. The sample report combines internal network, external surface, security score, executive summary, attack timeline, priority actions, and asset-level findings in one presentation file.",
      screenshot: "/screenshots/afnriskscan-presentation-html.png",
      video: "/media/afnriskscan-demo-tr.mp4",
      reportUrl: "/reports/afn-presentation-sample.html",
      alt: "AfnRiskScan HTML presentation report screenshot",
      imageLabel: "Real HTML presentation report",
      videoLabel: "Short demo video",
      openLabel: "Open sample HTML report",
      points: ["Internal and external surface in one report", "Overall score and severity distribution", "Executive summary and attack timeline", "Priority actions and asset-level evidence"],
    },
    settings: {
      title: "Settings and *controlled operating model*",
      text:
        "The product separates authorized scope, customer profile, platform accounts, and AI backend settings. The report therefore shows not only findings, but also where evidence is strong and where coverage is missing.",
      items: [
        ["Scope", "IP/CIDR, domain, external surface, and platforms to audit are defined explicitly."],
        ["Customer profile", "Industry, critical assets, and business context are used for AI prioritization."],
        ["Credential scope", "Authenticated audits run only on authorized platforms with approved accounts."],
        ["AI backend", "The backend URL setting routes analysis to the service; model and API key are managed in backend configuration."],
        ["Coverage gaps", "Evidence that cannot be collected or is out of scope is reflected as missing evidence in the report."],
      ],
    },
    architecture: {
      title: "Technical *architecture flow*",
      text: "AfnRiskScan is structured to produce evidence at every step from discovery to reporting. The output is not only a scan result, but a verifiable risk file.",
      items: [
        ["01", "Discovery", "IP/CIDR, AD seeds, TCP fallback, service, and device-family visibility."],
        ["02", "Authenticated Audit", "Approved audits for AD, Windows, SQL, firewall, M365, VMware, Veeam, and NAS."],
        ["03", "Passive Checks", "SMBv1, RDP NLA, TLS, DNS, mail, camera, container, and exposure signals."],
        ["04", "Evidence Bundle", "Findings, assets, proof, customer profile, coverage gaps, and business context are merged."],
        ["05", "AI Analysis", "Strict JSON, attack timeline, businessImpact, priorityActions, and missingEvidence outputs."],
        ["06", "Executive Report", "Executive summary, technical evidence, remediation plan, PDF/HTML/CSV, and trend output."],
      ],
    },
    workflow: {
      title: "*Assessment* pipeline",
      text: "The product flow is aligned with the current architecture documented in the application repository.",
      items: [
        ["01", "Discover", "Assets are found through IP/CIDR scope, AD seeds, and customer profiles."],
        ["02", "Classify", "Port, service, banner, vendor, and profile signals identify device families."],
        ["03", "Audit", "Authenticated and passive modules run within the approved scope."],
        ["04", "Risk engine", "Findings are combined with evidence and severity in the rule-based risk engine."],
        ["05", "AI + report", "Executive summaries, technical reports, HTML/PDF/CSV, and trend outputs are generated."],
      ],
    },
    about: {
      title: "A local *cybersecurity assessment product* by AFN Teknoloji",
      text:
        "AFN Teknoloji brings enterprise infrastructure, security, backup, Microsoft ecosystem, and consulting experience into AfnRiskScan. The goal is to make technical findings understandable, evidence-based, and action-oriented.",
      points: ["Designed for real enterprise infrastructure needs in Turkey and beyond", "Runs with an authorized and controlled assessment model", "Combines field experience with clear reporting language"],
    },
    cta: {
      title: "Clarify your *environment risk* with us",
      text: "Request a demo and see which modules create value for your network, firewall, AD, M365, and backup layers.",
      button: "Request Free Demo",
    },
    contact: {
      title: "*Contact*",
      text: "For AfnRiskScan demos, deployment, licensing, or reporting questions, contact the AFN Teknoloji team.",
      details: [
        { icon: "building", label: "Company", value: "AFN Teknoloji Bilişim Destek ve Danışmanlık Hizmetleri Tic. Ltd. Şti." },
        { icon: "pin", label: "Address", value: "Zümrütevler Mah. Hanımeli Cad. Tuna İş Merkezi No:13 K:3 D:6\nMaltepe / İstanbul 34852" },
        { icon: "phone", label: "Phone", value: "+90 216 572 50 40" },
        { icon: "mail", label: "Email", value: "satis@afnteknoloji.com" },
        { icon: "globe", label: "Web", value: "afnteknoloji.com / zafiyettarama.com.tr" },
      ],
      labels: { name: "Full Name *", company: "Company *", email: "Work Email *", phone: "Phone", organizationType: "Organization Type", assetCount: "Approx. Asset Count", modules: "Interested Modules", triedCe: "Tried CE?", message: "Message" },
      placeholders: { name: "Your name", company: "Company name", email: "name@company.com", phone: "+90 5XX XXX XX XX", organizationType: "MSP, manufacturing, finance, public sector...", assetCount: "E.g. 50-250 assets", modules: "AD, M365, firewall, Veeam, external surface...", triedCe: "Yes / No / Planning", message: "A short note about the network, domain, or platform you want to review." },
      submit: "Request Demo",
      sending: "Sending...",
      sentTitle: "Your message has been sent",
      sentText: "Our team will get back to you shortly.",
      error: "Submission failed. Please email satis@afnteknoloji.com directly.",
    },
    faq: {
      title: "Frequently asked *questions*",
      text: "Key questions IT teams ask before a demo or purchase.",
      items: [
        ["Is AfnRiskScan for unauthorized scanning?", "No. It must be used only on explicitly authorized enterprise systems and approved scope."],
        ["What is sent to AI?", "The evidence bundle can include customer profile, findings, audit records, internal/external surface results, and coverage gaps."],
        ["Is the API key stored in the desktop client?", "In backend mode, the API key is not held by the WPF client; analysis runs through the configured backend URL."],
        ["Can the report become a PDF?", "Yes. The HTML presentation report can be opened in a browser and printed to PDF; technical and table outputs are also supported."],
        ["How is credential use managed?", "Authenticated audits are planned to run only on authorized platforms with approved accounts."],
        ["What is the difference between CE and Pro?", "CE provides baseline discovery, port scanning, 8 Windows checks, and HTML/CSV reports. Pro adds enterprise deep assessment across AD, M365, firewall, Veeam, VMware, NAS, 68+ controls, and AI-assisted executive reporting."],
        ["What data is sent to AI?", "Authorized findings, evidence, customer profile, and coverage gaps can be sent. Prompt rules ask the model not to invent CVEs without evidence and to state missing scope explicitly."],
        ["Can it run offline?", "Discovery and some local assessment workflows can be reviewed without internet. M365, external surface, fresh CVE/AI, and email delivery flows may require connectivity or a backend."],
      ],
    },
    footer: "2026 AFN Teknoloji. AfnRiskScan must be used only on explicitly authorized systems.",
  },
} as const;

function Hi({ text }: { text: string }) {
  return <>{text.split("*").map((part, i) => (i % 2 === 1 ? <span key={i} className="hl">{part}</span> : part))}</>;
}

function SectionIntro({ kicker, title, text }: { kicker?: string; title: string; text: string }) {
  const titleParts = title.split("*");
  return (
    <div className="section-intro" data-reveal>
      {kicker ? <span className="section-kicker">{kicker}</span> : null}
      <h2>{titleParts.map((part, i) => (i % 2 === 1 ? <span key={i} className="hl">{part}</span> : part))}</h2>
      <p>{text}</p>
    </div>
  );
}

export function LandingPage({ locale }: { locale: Locale }) {
  const t = content[locale];
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [heroSlide, setHeroSlide] = useState(0);
  const emptyForm = { name: "", company: "", email: "", phone: "", organizationType: "", assetCount: "", modules: "", triedCe: "", message: "" };
  const [form, setForm] = useState(emptyForm);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const heroSlides = t.hero.slides;
  const activeHeroSlide = heroSlides[heroSlide] ?? heroSlides[0];

  useEffect(() => {
    const timer = window.setInterval(() => {
      setHeroSlide((value) => (value + 1) % heroSlides.length);
    }, 6800);

    return () => window.clearInterval(timer);
  }, [heroSlides.length]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    trackEvent("demo_form_submit_attempt", { locale });
    setStatus("sending");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, locale }),
      });
      setStatus(response.ok ? "sent" : "error");
      if (response.ok) {
        trackEvent("demo_form_submit_success", { locale });
        setForm(emptyForm);
      } else {
        trackEvent("demo_form_submit_error", { locale });
      }
    } catch {
      trackEvent("demo_form_submit_error", { locale });
      setStatus("error");
    }
  }

  const closeMenu = () => setMobileMenuOpen(false);

  return (
    <>
      <header className="site-header">
        <nav className="nav-shell" aria-label="Primary navigation">
          <a className="brand" href={locale === "tr" ? "/" : "/en"} onClick={closeMenu}>
            <span className="brand-mark"><Icon name="shield" size={18} /></span>
            <span>Afn<span>Risk</span>Scan</span>
          </a>

          <div className="nav-links">
            {t.navGroups.map((group) => (
              <div className="nav-group" key={group.label}>
                <button type="button">{group.label}</button>
                <div className="nav-popover">
                  {group.items.map((item) => (
                    <a key={item.href} href={item.href} onClick={() => trackEvent("nav_menu_click", { locale, group: group.label, label: item.label, target: item.href })}>
                      <span>{item.label}</span>
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="nav-actions">
            <a className="language-link" href={t.switchHref} onClick={() => trackEvent("language_switch_click", { locale, target: t.switchHref })}>{t.switchLabel}</a>
            <a className="nav-cta" href="#contact" onClick={() => trackEvent("demo_cta_click", { locale, placement: "nav" })}>{t.hero.primary}</a>
            <button
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? "Close navigation" : "Open navigation"}
              className="menu-button"
              onClick={() => setMobileMenuOpen((value) => !value)}
              type="button"
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </nav>

        {mobileMenuOpen && (
          <div className="mobile-menu">
            {t.navGroups.map((group) => (
              <div className="mobile-menu-group" key={group.label}>
                <strong>{group.label}</strong>
                {group.items.map((item) => (
                  <a key={item.href} href={item.href} onClick={() => { trackEvent("nav_menu_click", { locale, group: group.label, label: item.label, target: item.href, mobile: true }); closeMenu(); }}>{item.label}</a>
                ))}
              </div>
            ))}
            <a href={t.switchHref} onClick={() => { trackEvent("language_switch_click", { locale, target: t.switchHref, mobile: true }); closeMenu(); }}>{t.switchLabel}</a>
            <a className="mobile-cta" href="#contact" onClick={() => { trackEvent("demo_cta_click", { locale, placement: "mobile_menu" }); closeMenu(); }}>{t.hero.primary}</a>
          </div>
        )}
      </header>

      <main>
        <section className="hero-section">
          <div className="hero-shell">
            <div className="hero-copy">
              <h1>{t.hero.title}</h1>
              <div className="hero-slide-copy" key={activeHeroSlide.title}>
                <p className="hero-subtitle">{activeHeroSlide.title}</p>
                <p className="hero-text">{activeHeroSlide.text}</p>
              </div>
              <div className="hero-actions">
                <a className="primary-button" href="#contact" onClick={() => trackEvent("demo_cta_click", { locale, placement: "hero" })}>{t.hero.primary}<Icon name="arrow" size={17} /></a>
                <a className="secondary-button" href="#modules" onClick={() => trackEvent("module_explore_click", { locale, placement: "hero" })}>{t.hero.secondary}</a>
              </div>
              <div className="hero-slider" aria-label={locale === "tr" ? "Hero slaytları" : "Hero slides"}>
                {heroSlides.map((slide, index) => (
                  <button
                    aria-label={`${String(index + 1).padStart(2, "0")} - ${slide.title}`}
                    aria-pressed={heroSlide === index}
                    className={heroSlide === index ? "active" : ""}
                    key={slide.title}
                    onClick={() => setHeroSlide(index)}
                    type="button"
                  >
                    <span>{String(index + 1).padStart(2, "0")}</span>
                  </button>
                ))}
              </div>
              <div className="hero-stats">
                {t.hero.stats.map((stat) => (
                  <div key={stat.label}>
                    <strong><AnimatedCounter value={stat.value} /></strong>
                    <span>{stat.label}</span>
                  </div>
                ))}
              </div>
            </div>

            <HeroCinematicVisual
              locale={locale}
              risks={activeHeroSlide.risks}
              scanLines={activeHeroSlide.scanLines}
              visual={activeHeroSlide.visual}
            />
          </div>
        </section>

        <section className="content-section positioning-section" id="positioning">
          <SectionIntro kicker={locale === "tr" ? "Neden Farklı?" : "Why Different?"} title={t.positioning.title} text={t.positioning.text} />
          <div className="positioning-grid" data-reveal-stagger>
            {t.positioning.cards.map((card) => (
              <article className="positioning-card" key={card.title}>
                <span>{card.kicker}</span>
                <h3>{card.title}</h3>
                <p>{card.body}</p>
                <ul>
                  {card.points.map((point) => (
                    <li key={point}><Icon name="check" size={14} />{point}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="content-section comparison-section" id="comparison">
          <SectionIntro kicker={locale === "tr" ? "Karşılaştırma" : "Comparison"} title={t.comparison.title} text={t.comparison.text} />
          <div className="comparison-table">
            <div className="comparison-head">
              {t.comparison.columns.map((column) => (
                <strong key={column}>{column}</strong>
              ))}
            </div>
            {t.comparison.rows.map(([capability, classic, afn]) => (
              <div className="comparison-row" key={capability}>
                <b>{capability}</b>
                <span>{classic}</span>
                <span>{afn}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="content-section proof-section" id="proof">
          <SectionIntro
            kicker={locale === "tr" ? "Kanıt" : "Proof"}
            title={t.proof.title}
            text={t.proof.text}
          />
          <div className="proof-grid" data-reveal-stagger>
            <div className="proof-findings">
              {t.proof.findings.map((finding) => (
                <ProofFindingCard
                  key={finding.title}
                  severity={finding.severity}
                  title={finding.title}
                  remediation={finding.remediation}
                  verify={finding.verify}
                />
              ))}
            </div>
          </div>
        </section>

        <section className="content-section" id="features">
          <SectionIntro kicker={locale === "tr" ? "Yetkinlikler" : "Capabilities"} title={t.features.title} text={t.features.text} />
          <div className="feature-grid" data-reveal-stagger>
            {t.features.items.map((item) => (
              <article className="feature-card" key={item.title} style={{ "--accent": item.accent } as CSSProperties}>
                <div className="icon-tile"><Icon name={item.icon} size={23} /></div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="content-section section-alt" id="modules">
          <SectionIntro kicker={locale === "tr" ? "Modül Kapsamı" : "Module Coverage"} title={t.modules.title} text={t.modules.text} />
          <div className="module-grid" data-reveal-stagger>
            {t.modules.items.map((item) => (
              <article className="module-card" key={item.title}>
                <div className="module-heading">
                  <div className="icon-tile"><Icon name={item.icon} size={22} /></div>
                  <h3>{item.title}</h3>
                </div>
                <p>{item.desc}</p>
                <ul>
                  {item.bullets.map((bullet) => (
                    <li key={bullet}><Icon name="check" size={15} />{bullet}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="content-section gallery-section" id="screens">
          <SectionIntro kicker={locale === "tr" ? "Ürün Ekranları" : "Product Screens"} title={t.gallery.title} text={t.gallery.text} />
          <div className="gallery-grid" data-reveal-stagger>
            {t.gallery.items.map((item) => (
              <article className="gallery-card" key={item.title}>
                <Image src={item.src} alt={item.alt} width={1280} height={900} sizes="(max-width: 1080px) 100vw, 360px" />
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="content-section controls-section" id="controls">
          <SectionIntro kicker={locale === "tr" ? "68+ Kontrol" : "68+ Controls"} title={t.controls.title} text={t.controls.text} />
          <div className="controls-grid" data-reveal-stagger>
            {t.controls.groups.map(([group, controls]) => (
              <article className="controls-card" key={group}>
                <h3>{group}</h3>
                <ul>
                  {controls.map((control) => (
                    <li key={control}><Icon name="check" size={14} />{control}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="content-section demo-flow-section" id="demo-flow">
          <SectionIntro kicker={locale === "tr" ? "Demo Akışı" : "Demo Flow"} title={t.demoFlow.title} text={t.demoFlow.text} />
          <div className="demo-flow-grid" data-reveal-stagger>
            {t.demoFlow.steps.map(([n, title, text]) => (
              <article key={n}>
                <strong>{n}</strong>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="community-section" id="community-edition">
          <div className="community-copy">
            <span>{t.community.eyebrow}</span>
            <h2><Hi text={t.community.title} /></h2>
            <p>{t.community.text}</p>
            <div className="community-actions">
              <a className="primary-button" href={t.community.githubUrl} target="_blank" rel="noreferrer" onClick={() => trackEvent("ce_github_click", { locale, placement: "community_section" })}>
                {t.community.githubLabel}<Icon name="arrow" size={17} />
              </a>
              <a className="secondary-button" href="#contact" onClick={() => trackEvent("demo_cta_click", { locale, placement: "community_section" })}>
                {t.hero.primary}<Icon name="arrow" size={17} />
              </a>
            </div>
          </div>
          <div className="community-panel">
            <div className="terminal-card">
              <span>{t.community.commandLabel}</span>
              <code>{t.community.command}</code>
            </div>
            <div className="edition-grid">
              <article>
                <h3>CE</h3>
                <ul>
                  {t.community.ceItems.map((item) => (
                    <li key={item}><Icon name="check" size={14} />{item}</li>
                  ))}
                </ul>
              </article>
              <article>
                <h3>Pro</h3>
                <ul>
                  {t.community.proItems.map((item) => (
                    <li key={item}><Icon name="check" size={14} />{item}</li>
                  ))}
                </ul>
              </article>
            </div>
            <p className="community-note">{t.community.note}</p>
          </div>
        </section>

        <section className="content-section use-case-section" id="use-cases">
          <SectionIntro kicker={locale === "tr" ? "Sektör Senaryoları" : "Use Cases"} title={t.useCases.title} text={t.useCases.text} />
          <div className="use-case-grid" data-reveal-stagger>
            {t.useCases.items.map(([title, text]) => (
              <article key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="content-section seo-hub-section" id="solution-pages">
          <SectionIntro kicker={locale === "tr" ? "Çözüm Sayfaları" : "Solution Pages"} title={t.seoHub.title} text={t.seoHub.text} />
          <div className="seo-hub-grid" data-reveal-stagger>
            {t.seoHub.links.map(([href, label]) => (
              <a key={href} href={href}>
                <span>{label}</span>
                <Icon name="arrow" size={16} />
              </a>
            ))}
          </div>
        </section>

        <section className="ai-section" id="ai">
          <div className="ai-copy">
            <h2><Hi text={t.ai.title} /></h2>
            <p>{t.ai.text}</p>
            <div className="ai-list">
              {t.ai.bullets.map((item) => (
                <span key={item}><Icon name="check" size={15} />{item}</span>
              ))}
            </div>
          </div>
          <div className="report-preview">
            <div>{t.ai.previewTitle}</div>
            <p>{t.ai.preview}</p>
          </div>
          <div className="pipeline-grid" data-reveal-stagger>
            {t.ai.pipeline.map((group) => (
              <article className="pipeline-card" key={group.title}>
                <h3>{group.title}</h3>
                <ul>
                  {group.items.map((item) => (
                    <li key={item}><Icon name="check" size={14} />{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="content-section reporting-section" id="reporting">
          <SectionIntro kicker={locale === "tr" ? "Raporlama Modeli" : "Report Model"} title={t.reporting.title} text={t.reporting.text} />
          <div className="reporting-grid" data-reveal-stagger>
            {t.reporting.items.map((item) => (
              <article className="reporting-card" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="content-section report-embed-section" id="report-embed">
          <SectionIntro
            kicker={locale === "tr" ? "Örnek Rapor" : "Sample Report"}
            title={locale === "tr" ? "HTML sunum raporu *önizlemesi*" : "HTML presentation report *preview*"}
            text={
              locale === "tr"
                ? "Aşağıdaki çerçeve, AfnRiskScan tarafından üretilen gerçek örnek HTML sunum raporunu gösterir."
                : "The frame below shows a real sample HTML presentation report generated by AfnRiskScan."
            }
          />
          <ReportEmbedFrame
            src="/reports/afn-presentation-sample.html"
            title={t.reportEmbed.title}
            openLabel={t.reportEmbed.openLabel}
            openHref="/reports/afn-presentation-sample.html"
          />
        </section>

        <section className="media-section" id="report-screen">
          <div className="media-copy">
            <h2><Hi text={t.media.title} /></h2>
            <p>{t.media.text}</p>
            <ul>
              {t.media.points.map((point) => (
                <li key={point}><Icon name="check" size={15} />{point}</li>
              ))}
            </ul>
            <div className="media-actions">
              <a className="primary-button" href={t.media.reportUrl} target="_blank" rel="noreferrer" onClick={() => trackEvent("sample_report_open", { locale, placement: "media_section_button" })}>
                {t.media.openLabel}<Icon name="arrow" size={17} />
              </a>
            </div>
          </div>
          <div className="media-showcase">
            <figure className="report-shot">
              <span>{t.media.imageLabel}</span>
              <a href={t.media.reportUrl} target="_blank" rel="noreferrer" aria-label={t.media.openLabel} onClick={() => trackEvent("sample_report_open", { locale, placement: "media_section_image" })}>
                <Image src={t.media.screenshot} alt={t.media.alt} width={1440} height={1400} sizes="(max-width: 1080px) 100vw, 680px" />
              </a>
            </figure>
            <figure className="demo-video">
              <span>{t.media.videoLabel}</span>
              <video controls muted preload="metadata" poster={t.media.screenshot}>
                <source src={t.media.video} type="video/mp4" />
              </video>
            </figure>
          </div>
        </section>

        <section className="settings-section">
          <div>
            <h2><Hi text={t.settings.title} /></h2>
            <p>{t.settings.text}</p>
          </div>
          <div className="settings-list">
            {t.settings.items.map(([title, text]) => (
              <article key={title}>
                <strong>{title}</strong>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="content-section architecture-section" id="architecture">
          <SectionIntro kicker={locale === "tr" ? "Mimari Akış" : "Architecture Flow"} title={t.architecture.title} text={t.architecture.text} />
          <ArchitectureFlow locale={locale} />
          <div className="architecture-grid" data-reveal-stagger>
            {t.architecture.items.map(([n, title, text]) => (
              <article key={n}>
                <strong>{n}</strong>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="content-section" id="workflow">
          <SectionIntro kicker={locale === "tr" ? "Pipeline" : "Pipeline"} title={t.workflow.title} text={t.workflow.text} />
          <div className="workflow-rail" data-reveal-stagger>
            {t.workflow.items.map(([n, title, text]) => (
              <article key={n}>
                <strong>{n}</strong>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="about-section" id="about">
          <div>
            <h2><Hi text={t.about.title} /></h2>
            <p>{t.about.text}</p>
          </div>
          <ul>
            {t.about.points.map((point) => (
              <li key={point}><Icon name="check" size={16} />{point}</li>
            ))}
          </ul>
        </section>

        <section className="cta-band" data-reveal>
          <h2><Hi text={t.cta.title} /></h2>
          <p>{t.cta.text}</p>
          <a className="primary-button" href="#contact" onClick={() => trackEvent("demo_cta_click", { locale, placement: "cta_band" })}>{t.cta.button}<Icon name="arrow" size={17} /></a>
        </section>

        <section className="content-section faq-section" id="faq">
          <SectionIntro kicker={locale === "tr" ? "SSS" : "FAQ"} title={t.faq.title} text={t.faq.text} />
          <div className="faq-list" data-reveal-stagger>
            {t.faq.items.map(([question, answer]) => (
              <details key={question}>
                <summary>{question}</summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="contact-copy">
            <h2><Hi text={t.contact.title} /></h2>
            <p>{t.contact.text}</p>
            <div className="contact-list">
              {t.contact.details.map((item) => (
                <div key={item.label}>
                  <span><Icon name={item.icon} size={20} /></span>
                  <p><b>{item.label}</b>{item.value}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="form-panel">
            {status === "sent" ? (
              <div className="sent-state">
                <Icon name="shield" size={34} />
                <h3>{t.contact.sentTitle}</h3>
                <p>{t.contact.sentText}</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div className="form-grid">
                  <label>{t.contact.labels.name}<input required value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} placeholder={t.contact.placeholders.name} /></label>
                  <label>{t.contact.labels.company}<input required value={form.company} onChange={(event) => setForm({ ...form, company: event.target.value })} placeholder={t.contact.placeholders.company} /></label>
                </div>
                <label>{t.contact.labels.email}<input required type="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} placeholder={t.contact.placeholders.email} /></label>
                <label>{t.contact.labels.phone}<input type="tel" value={form.phone} onChange={(event) => setForm({ ...form, phone: event.target.value })} placeholder={t.contact.placeholders.phone} /></label>
                <div className="form-grid">
                  <label>{t.contact.labels.organizationType}<input value={form.organizationType} onChange={(event) => setForm({ ...form, organizationType: event.target.value })} placeholder={t.contact.placeholders.organizationType} /></label>
                  <label>{t.contact.labels.assetCount}<input value={form.assetCount} onChange={(event) => setForm({ ...form, assetCount: event.target.value })} placeholder={t.contact.placeholders.assetCount} /></label>
                </div>
                <label>{t.contact.labels.modules}<input value={form.modules} onChange={(event) => setForm({ ...form, modules: event.target.value })} placeholder={t.contact.placeholders.modules} /></label>
                <label>{t.contact.labels.triedCe}<input value={form.triedCe} onChange={(event) => setForm({ ...form, triedCe: event.target.value })} placeholder={t.contact.placeholders.triedCe} /></label>
                <label>{t.contact.labels.message}<textarea rows={4} value={form.message} onChange={(event) => setForm({ ...form, message: event.target.value })} placeholder={t.contact.placeholders.message} /></label>
                {status === "error" && <p className="form-error">{t.contact.error}</p>}
                <button className="primary-button" disabled={status === "sending"} type="submit">
                  {status === "sending" ? t.contact.sending : t.contact.submit}
                  <Icon name="arrow" size={17} />
                </button>
              </form>
            )}
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="brand">
          <span className="brand-mark"><Icon name="shield" size={18} /></span>
          <span>Afn<span>Risk</span>Scan</span>
        </div>
        <p>{t.footer}</p>
      </footer>
    </>
  );
}
