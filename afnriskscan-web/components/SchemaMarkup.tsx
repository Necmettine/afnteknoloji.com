// Yapılandırılmış veri. ÖNEMLİ: JSON-LD sunucuda basılır (next/script ile
// "afterInteractive" kullanılırsa etiket yalnız tarayıcıda oluşur; JavaScript
// çalıştırmayan arama/AI tarayıcıları şemayı hiç göremez).
const SITE_URL = "https://risktarama.com.tr";
const PARENT_SITE = "https://afnteknoloji.com";

const NAP = {
  legalName:
    "AFN Teknoloji Bilişim Destek ve Danışmanlık Hizmetleri Tic. Ltd. Şti.",
  street: "Zümrütevler Mah. Hanımeli Cad. Tuna İş Merkezi No:13 K:3 D:6",
  district: "Maltepe",
  city: "İstanbul",
  postalCode: "34852",
  phoneSchema: "+90-216-572-50-40",
  email: "satis@afnteknoloji.com",
  geo: { latitude: 40.9358, longitude: 29.1394 },
} as const;

const ADDRESS = {
  "@type": "PostalAddress",
  streetAddress: NAP.street,
  addressLocality: NAP.district,
  addressRegion: NAP.city,
  postalCode: NAP.postalCode,
  addressCountry: "TR",
};

const SERVICE_AREAS = [
  { "@type": "City", name: "İstanbul" },
  { "@type": "AdministrativeArea", name: "İstanbul Anadolu Yakası" },
  { "@type": "AdministrativeArea", name: "İstanbul Avrupa Yakası" },
  { "@type": "Country", name: "Türkiye" },
];

const SAME_AS = [
  PARENT_SITE,
  "https://medya.afnteknoloji.com",
  "https://www.linkedin.com/company/afn-teknoloji-bili%C5%9Fim-destek-ve-dan%C4%B1%C5%9Fmanl%C4%B1k-hizmetleri/",
];

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "AFN Teknoloji",
      legalName: NAP.legalName,
      url: PARENT_SITE,
      email: NAP.email,
      telephone: NAP.phoneSchema,
      address: ADDRESS,
      areaServed: SERVICE_AREAS,
      sameAs: SAME_AS,
    },
    {
      // Siber güvenlik denetimini bir hizmet olarak sunan yerel işletme kaydı.
      // "İstanbul siber güvenlik firması" tipi sorularda eşleşmeyi bu sağlıyor.
      "@type": ["ProfessionalService", "LocalBusiness"],
      "@id": `${SITE_URL}/#localbusiness`,
      name: "AFN Teknoloji — AfnRiskScan Siber Risk Denetimi",
      legalName: NAP.legalName,
      url: SITE_URL,
      email: NAP.email,
      telephone: NAP.phoneSchema,
      image: `${SITE_URL}/og-image.svg`,
      priceRange: "$$",
      currenciesAccepted: "TRY",
      description:
        "İstanbul merkezli siber güvenlik denetimi: iç ağ keşfi ve kimlikli audit, dış yüzey analizi, zafiyet tarama, Microsoft 365 ve Active Directory güvenlik denetimi, firewall ve yedekleme kontrolü, yapay zekâ destekli risk raporlaması.",
      address: ADDRESS,
      geo: {
        "@type": "GeoCoordinates",
        latitude: NAP.geo.latitude,
        longitude: NAP.geo.longitude,
      },
      areaServed: SERVICE_AREAS,
      knowsLanguage: ["tr", "en"],
      parentOrganization: { "@id": `${SITE_URL}/#organization` },
      sameAs: SAME_AS,
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
          ],
          opens: "09:00",
          closes: "18:00",
        },
      ],
    },
    {
      "@type": "Service",
      "@id": `${SITE_URL}/#service`,
      serviceType: "Siber güvenlik denetimi ve zafiyet analizi",
      provider: { "@id": `${SITE_URL}/#localbusiness` },
      areaServed: SERVICE_AREAS,
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Siber Risk Denetim Hizmetleri",
        itemListElement: [
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "İç ağ tarama ve kimlikli audit",
              description:
                "Ağdaki cihazların keşfi, Windows/sunucu yapılandırma denetimi ve yetki analizi.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Dış yüzey analizi",
              description:
                "İnternete açık servislerin, sertifikaların ve yanlış yapılandırmaların tespiti.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Microsoft 365 ve Active Directory güvenlik denetimi",
              description:
                "Kimlik, MFA, paylaşım ve yetki yapılandırmalarının kurumsal güvenlik kontrol listesine göre denetlenmesi.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Yapay zekâ destekli risk raporu",
              description:
                "Bulguların iş etkisine göre önceliklendirildiği, yöneticiye hazır risk raporu.",
            },
          },
        ],
      },
    },
    {
      "@type": "SoftwareApplication",
      "@id": `${SITE_URL}/#software`,
      name: "AfnRiskScan",
      applicationCategory: "SecurityApplication",
      operatingSystem: "Windows",
      description:
        "AfnRiskScan is an enterprise cyber risk assessment platform for internal discovery, authenticated audit, passive security checks, external surface analysis, Microsoft 365 review, AI-assisted analysis, and reporting.",
      publisher: { "@id": `${SITE_URL}/#organization` },
      url: SITE_URL,
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: "AfnRiskScan",
      url: SITE_URL,
      inLanguage: "tr-TR",
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
    {
      "@type": "FAQPage",
      "@id": `${SITE_URL}/#faq`,
      mainEntity: [
        {
          "@type": "Question",
          name: "AfnRiskScan yetkisiz tarama için mi kullanılır?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Hayır. AfnRiskScan yalnızca açık yetki verilen kurumsal sistemlerde ve onaylı kapsamda kullanılmalıdır.",
          },
        },
        {
          "@type": "Question",
          name: "AI'a ne gönderilir?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Evidence bundle müşteri profili, bulgular, audit kayıtları, iç/dış yüzey sonuçları ve coverage gap bilgilerini içerebilir.",
          },
        },
        {
          "@type": "Question",
          name: "Rapor PDF olur mu?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "HTML sunum raporu tarayıcıda açılıp PDF olarak yazdırılabilir; teknik ve tablo bazlı çıktılar da desteklenir.",
          },
        },
        {
          "@type": "Question",
          name: "Siber risk denetimini kim yapıyor?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Denetimi İstanbul Maltepe merkezli AFN Teknoloji Bilişim Destek ve Danışmanlık Hizmetleri Tic. Ltd. Şti. yürütür; kurumsal IT destek ve sistem danışmanlığı hizmetleri de aynı ekip tarafından verilir.",
          },
        },
      ],
    },
  ],
};

export function SchemaMarkup() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
