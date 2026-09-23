"use client";
import { Mail, Phone, MapPin } from "lucide-react";
import Image from "next/image";
import { usePathname } from "next/navigation";

const linksTr: Record<string, { label: string; href: string }[]> = {
  "Site Haritası": [
    { label: "Anasayfa", href: "/" },
    { label: "Hakkımızda", href: "/hakkimizda" },
    { label: "Hizmetlerimiz", href: "/hizmetlerimiz" },
    { label: "Çözümlerimiz", href: "/cozumlerimiz" },
    { label: "Referanslarımız", href: "/referanslarimiz" },
    { label: "Blog", href: "/blog" },
    { label: "Destek Talebi", href: "/destek" },
    { label: "Online Ödeme", href: "/odeme" },
    { label: "İletişim", href: "/iletisim" },
  ],
  Çözümlerimiz: [
    { label: "Sanallaştırma", href: "/cozumlerimiz/sanallastirma" },
    { label: "Veri Yedekleme", href: "/cozumlerimiz/veri-yedekleme-cozumleri" },
    { label: "Ağ Güvenliği", href: "/cozumlerimiz/ag-ve-internet-guvenligi-cozumleri" },
    { label: "Felaket Koruma", href: "/cozumlerimiz/felaket-koruma-senaryolari" },
    { label: "Veri Tekilleştirme", href: "/cozumlerimiz/veri-tekillestirme" },
    { label: "Mobil Çözümler", href: "/cozumlerimiz/mobil-cozumler" },
    { label: "Zimbra Türkiye", href: "/zimbra" },
    { label: "5651 Loglama", href: "/cozumlerimiz/5651-loglama" },
  ],
  Hizmetlerimiz: [
    { label: "Kurumsal IT Destek (İstanbul)", href: "/kurumsal-it-destek" },
    { label: "Sistem Danışmanlığı", href: "/hizmetlerimiz/sistem-danismanligi" },
    { label: "BT Güvenlik", href: "/hizmetlerimiz/bt-guvenlik-sistemleri-bakim-destek" },
    { label: "PC-Sunucu Destek", href: "/hizmetlerimiz/pc-sunucu-bakim-destek" },
    { label: "Yardım Masası", href: "/hizmetlerimiz/yardim-masasi" },
    { label: "Ağ Güvenliği", href: "/hizmetlerimiz/ag-ve-guvenlik-danismanligi" },
    { label: "Virüs Koruma / EDR & XDR", href: "/guvenlik-yazilimlari" },
  ],
};

const linksEn: Record<string, { label: string; href: string }[]> = {
  "Site Map": [
    { label: "Home", href: "/en" },
    { label: "About Us", href: "/en/hakkimizda" },
    { label: "Services", href: "/en/hizmetlerimiz" },
    { label: "Solutions", href: "/en/cozumlerimiz" },
    { label: "References", href: "/en/referanslarimiz" },
    { label: "Blog", href: "/blog" },
    { label: "Support Request", href: "/destek" },
    { label: "Online Payment", href: "/odeme" },
    { label: "Contact", href: "/en/iletisim" },
  ],
  Solutions: [
    { label: "Virtualization", href: "/en/cozumlerimiz/sanallastirma" },
    { label: "Data Backup", href: "/en/cozumlerimiz/veri-yedekleme-cozumleri" },
    { label: "Network Security", href: "/en/cozumlerimiz/ag-ve-internet-guvenligi-cozumleri" },
    { label: "Disaster Protection", href: "/en/cozumlerimiz/felaket-koruma-senaryolari" },
    { label: "Data Deduplication", href: "/en/cozumlerimiz/veri-tekillestirme" },
    { label: "Mobile Solutions", href: "/en/cozumlerimiz/mobil-cozumler" },
    { label: "Zimbra Turkey", href: "/zimbra" },
    { label: "5651 Logging", href: "/en/cozumlerimiz/5651-loglama" },
  ],
  Services: [
    { label: "Corporate IT Support (Istanbul)", href: "/kurumsal-it-destek" },
    { label: "System Consulting", href: "/en/hizmetlerimiz/sistem-danismanligi" },
    { label: "IT Security", href: "/en/hizmetlerimiz/bt-guvenlik-sistemleri-bakim-destek" },
    { label: "PC-Server Support", href: "/en/hizmetlerimiz/pc-sunucu-bakim-destek" },
    { label: "Help Desk", href: "/en/hizmetlerimiz/yardim-masasi" },
    { label: "Network Security", href: "/en/hizmetlerimiz/ag-ve-guvenlik-danismanligi" },
    { label: "Antivirus / EDR & XDR", href: "/en/guvenlik-yazilimlari" },
  ],
};

// AFN grup siteleri. Arama motorlari (ve Brave uzerinden Claude) bu alan adlarini YALNIZ link
// takip ederek kesfedebiliyor; ana siteden link verilmedigi surece indekse hic girmiyorlar.
const grupSiteleri: { label: string; href: string; not: string }[] = [
  { label: "İstanbul IT Destek", href: "https://itdestekistanbul.com.tr", not: "Yerinde ve uzaktan IT destek" },
  { label: "Kurumsal IT Destek", href: "https://kurumsalitdestek.com.tr", not: "Dış kaynak bilgi işlem" },
  { label: "Sunucu Bakımı", href: "https://sunucubakimi.com.tr", not: "Sunucu bakım ve izleme" },
  { label: "Türkiye Bilişim", href: "https://turkiyebilisim.com.tr", not: "Kurumsal BT çözümleri" },
  { label: "AFN Medya", href: "https://medya.afnteknoloji.com", not: "Web tasarım ve dijital medya" },
  { label: "CRM Yapay Zekâ", href: "https://crmyapayzeka.com.tr", not: "Yapay zekâ destekli CRM" },
  { label: "Otomasyon CRM", href: "https://otomasyoncrm.com.tr", not: "Teklif ve satış otomasyonu" },
  { label: "Yapay Zekâ Flow", href: "https://yapayzekaflow.com.tr", not: "İş akışı otomasyonu" },
  { label: "ShamashAi", href: "https://shamashai.com.tr", not: "Yapay zekâ ürünü" },
  { label: "Risk Taraması", href: "https://risktarama.com.tr", not: "Siber risk analizi" },
];

const socials = [
  {
    name: "Facebook",
    href: "https://www.facebook.com/AfnTeknolojiBilsimDestek",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
      </svg>
    ),
  },
  {
    name: "Twitter / X",
    href: "https://twitter.com/AfnTeknoloji",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
      </svg>
    ),
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/company/afn-teknoloji-bili%C5%9Fim-destek-ve-dan%C4%B1%C5%9Fmanl%C4%B1k-hizmetleri/",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z"/>
        <circle cx="4" cy="4" r="2"/>
      </svg>
    ),
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/afn_teknoloji/",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
        <circle cx="12" cy="12" r="4"/>
        <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none"/>
      </svg>
    ),
  },
  {
    name: "YouTube",
    href: "https://www.youtube.com/@afnteknolojibilisim",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"/>
        <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="white"/>
      </svg>
    ),
  },
];

export default function Footer() {
  const pathname = usePathname() || "/";
  const isEn = pathname.startsWith("/en");
  const links = isEn ? linksEn : linksTr;

  return (
    <footer className="bg-[#060810] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-5 gap-12">
          <div className="lg:col-span-2">
            <div className="mb-6">
              <Image
                src="/logo.png"
                alt="AFN Teknoloji Logo"
                width={150}
                height={56}
                className="h-12 w-auto object-contain brightness-0 invert"
              />
            </div>
            <p className="text-gray-500 text-sm leading-relaxed mb-6 max-w-xs">
              {isEn
                ? "We deliver enterprise IT infrastructure, system security, and technology solutions with 10+ years of experience."
                : "Kurumsal BT altyapısı, sistem güvenliği ve teknoloji çözümlerinde 10+ yıllık deneyimle hizmetinizdeyiz."}
            </p>
            <div className="space-y-3 mb-6">
              <a href="tel:+902165725040" className="flex items-center gap-3 text-gray-400 hover:text-[#F5A623] transition-colors text-sm">
                <Phone className="w-4 h-4 text-[#F5A623]" /> +90 216 572 50 40 {isEn ? "(Landline)" : "(Sabit Hat)"}
              </a>
              <a href="mailto:info@afnteknoloji.com" className="flex items-center gap-3 text-gray-400 hover:text-[#F5A623] transition-colors text-sm">
                <Mail className="w-4 h-4 text-[#F5A623]" /> info@afnteknoloji.com
              </a>
              <div className="flex items-start gap-3 text-gray-400 text-sm">
                <MapPin className="w-4 h-4 text-[#F5A623] mt-0.5 flex-shrink-0" />
                <span>
                  Zümrütevler Mah. Hanımeli Cad. Tuna İş Merkezi No:13 K:3 D:6
                  <br />
                  Maltepe / İstanbul 34852
                </span>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              {socials.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={social.name}
                  aria-label={social.name}
                  className="flex items-center gap-2 rounded-lg bg-white/5 border border-white/10 px-3 py-2 text-xs text-gray-400 hover:text-[#F5A623] hover:border-[#F5A623]/40 transition-all"
                >
                  {social.icon}
                  <span className="hidden sm:inline">{social.name}</span>
                </a>
              ))}
            </div>
          </div>

          {Object.entries(links).map(([title, items]) => (
            <div key={title}>
              <h4 className="font-bold text-white mb-4 text-sm tracking-wide">{title}</h4>
              <ul className="space-y-2">
                {items.map((item) => (
                  <li key={item.href}>
                    <a href={item.href} className="text-gray-500 hover:text-[#F5A623] transition-colors text-sm">
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* AFN grup siteleri — hem ziyaretçi için, hem de arama motorlarının bu alan adlarını
            keşfedebilmesi için (link verilmediği sürece indekslenmiyorlar) */}
        <div className="mt-12 pt-8 border-t border-white/5">
          <h4 className="font-bold text-white mb-3 text-sm tracking-wide">
            {isEn ? "AFN Group Sites" : "AFN Grup Siteleri"}
          </h4>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {grupSiteleri.map((site) => (
              <li key={site.href}>
                <a
                  href={site.href}
                  title={site.not}
                  className="text-gray-500 hover:text-[#F5A623] transition-colors text-sm"
                >
                  {site.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Güvenli ödeme şeridi — kartlı ödeme kuruluş logoları ve güvenlik ibareleri */}
        <div className="mt-12 pt-8 border-t border-white/5">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-5">
            <div className="flex flex-wrap items-center justify-center gap-3">
              {/* Visa */}
              <span className="flex h-9 items-center rounded-md bg-white px-3" title="Visa" aria-label="Visa">
                <svg width="44" height="15" viewBox="0 0 48 16">
                  <text x="0" y="13" fontFamily="Arial, sans-serif" fontSize="15" fontWeight="bold" fontStyle="italic" fill="#1A1F71">VISA</text>
                </svg>
              </span>
              {/* Mastercard */}
              <span className="flex h-9 items-center gap-1.5 rounded-md bg-white px-3" title="Mastercard" aria-label="Mastercard">
                <svg width="34" height="22" viewBox="0 0 34 22">
                  <circle cx="12" cy="11" r="10" fill="#EB001B" />
                  <circle cx="22" cy="11" r="10" fill="#F79E1B" fillOpacity="0.9" />
                  <path d="M17 3.2a10 10 0 0 1 0 15.6 10 10 0 0 1 0-15.6z" fill="#FF5F00" />
                </svg>
                <span className="text-[10px] font-bold text-gray-800">mastercard</span>
              </span>
              {/* SSL */}
              <span className="flex h-9 items-center gap-1.5 rounded-md border border-green-500/30 bg-green-500/10 px-3 text-[11px] font-semibold text-green-400" title="256-bit SSL Sertifikası">
                <svg width="12" height="14" viewBox="0 0 12 14" fill="currentColor"><path d="M6 0a4 4 0 0 0-4 4v2H1a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1V7a1 1 0 0 0-1-1h-1V4a4 4 0 0 0-4-4zM4 4a2 2 0 1 1 4 0v2H4V4z"/></svg>
                256-bit SSL
              </span>
              {/* 3D Secure */}
              <span className="flex h-9 items-center gap-1.5 rounded-md border border-blue-500/30 bg-blue-500/10 px-3 text-[11px] font-semibold text-blue-400" title="3D Secure ile Güvenli Ödeme">
                <svg width="12" height="14" viewBox="0 0 12 14" fill="currentColor"><path d="M6 0 0 2v5c0 3.7 2.6 6.2 6 7 3.4-.8 6-3.3 6-7V2L6 0z"/></svg>
                3D Secure
              </span>
            </div>
            <p className="max-w-md text-center lg:text-right text-[11px] leading-relaxed text-gray-600">
              {isEn
                ? "Card payments are processed on the bank's 3D Secure page over a 256-bit SSL encrypted connection. Card details are never stored on our systems."
                : "Kartlı ödemeler, 256-bit SSL şifreli bağlantı üzerinden bankanın 3D Secure sayfasında alınır. Kart bilgileriniz sistemlerimizde saklanmaz."}
            </p>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-600 text-sm">
            {isEn ? "© 2026 AFN Technology. All rights reserved." : "© 2026 AFN Teknoloji. Tüm hakları saklıdır."}
          </p>
          <div className="flex items-center gap-4">
            <a href="/gizlilik-politikasi" className="text-xs text-gray-600 hover:text-gray-400 transition-colors">
              {isEn ? "Privacy Policy" : "Gizlilik Politikası"}
            </a>
            <a href="/odeme" className="text-xs text-gray-600 hover:text-gray-400 transition-colors">
              {isEn ? "Secure Online Payment" : "Güvenli Online Ödeme"}
            </a>
            <div className="flex items-center gap-2 text-xs text-gray-700">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              {isEn ? "Contact and support channels active" : "İletişim ve destek kanalları aktif"}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
