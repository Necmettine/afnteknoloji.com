/** @type {import('next').NextConfig} */
const securityHeaders = [
  {
    key: "X-Frame-Options",
    value: "SAMEORIGIN",
  },
  {
    key: "Content-Security-Policy",
    value: [
      "frame-ancestors 'self'",
      "object-src 'none'",
      "base-uri 'self'",
      // İki ödeme akışı vardır ve İKİSİ de form-action'da izinli olmalıdır:
      // 1) Token'lı linkler: 'self' (/api/odeme-baslat) → Akbank 3D Secure.
      // 2) /odeme genel formu: CRM /Ode/Olustur'a POST (kayıt orada açılır).
      // CRM buradan çıkarılınca tarayıcı formu SESSİZCE engelliyor (banka denetimi buna takıldı).
      "form-action 'self' https://virtualpospaymentgateway.akbank.com https://crm.afnteknoloji.com",
      "upgrade-insecure-requests",
    ].join("; "),
  },
  {
    key: "X-Content-Type-Options",
    value: "nosniff",
  },
  {
    key: "Referrer-Policy",
    value: "origin-when-cross-origin",
  },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), browsing-topics=()",
  },
  {
    key: "Strict-Transport-Security",
    value: "max-age=31536000",
  },
];

const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "afnteknoloji.com",
      },
    ],
  },
  async redirects() {
    return [
      // .com.tr ve www ana alan adına 301 — Vercel bu hostlara SSL verir,
      // biz de kopya içerik yerine tek kanonik adrese (afnteknoloji.com) yönlendiririz
      {
        source: "/:path*",
        has: [{ type: "host", value: "afnteknoloji.com.tr" }],
        destination: "https://afnteknoloji.com/:path*",
        permanent: true,
      },
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.afnteknoloji.com.tr" }],
        destination: "https://afnteknoloji.com/:path*",
        permanent: true,
      },
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.afnteknoloji.com" }],
        destination: "https://afnteknoloji.com/:path*",
        permanent: true,
      },
      // 404 → Doğru sayfalara yönlendirme (Google Search Console)
      {
        source: "/hizmetlerimiz/olaganustu-durum-danismanligi-2/:path(.*)",
        destination: "/hizmetlerimiz",
        permanent: true,
      },
      {
        source: "/log-a-support-ticket/:path(.*)",
        destination: "/destek",
        permanent: true,
      },
      {
        source: "/907-2/:path(.*)",
        destination: "/",
        permanent: true,
      },
      {
        source: "/907-2",
        destination: "/",
        permanent: true,
      },
      {
        source: "/cozumlerimiz/yapisal-kablolama-2/:path(.*)",
        destination: "/cozumlerimiz",
        permanent: true,
      },
      {
        source: "/veeam.html",
        destination: "/veeam",
        permanent: true,
      },
      // EN çözümlerimiz — özel sayfalara yönlendirme
      {
        source: "/en/cozumlerimiz/afnriskscan",
        destination: "/en/afnriskscan",
        permanent: true,
      },
      {
        source: "/en/cozumlerimiz/shamashai",
        destination: "/shamashai",
        permanent: true,
      },
      // WordPress kalıntı URL'leri
      {
        source: "/wp-:path(.*)",
        destination: "/",
        permanent: true,
      },
      {
        source: "/wordpress/:path(.*)",
        destination: "/",
        permanent: true,
      },
      {
        source: "/elementor-hf/:path(.*)",
        destination: "/",
        permanent: true,
      },
      {
        source: "/locations.kml",
        destination: "/",
        permanent: true,
      },
      // Eski WordPress blog URL formatı (kategori_id-...)
      {
        source: "/kategori_id-:path(.*)",
        destination: "/blog",
        permanent: true,
      },
      // WordPress kategori URL'leri
      {
        source: "/category/genel/siber-guvenlk/:path(.*)",
        destination: "/guvenlik-yazilimlari",
        permanent: true,
      },
      {
        source: "/category/:path(.*)",
        destination: "/blog",
        permanent: true,
      },
      // Eski blog yazıları — Make.com linkedin-post slug formatı
      {
        source: "/blog/linkedin-post-:slug(.*)",
        destination: "/blog",
        permanent: true,
      },
      // Silinmiş blog yazıları — eski slug formatı (-XXXX sonekli)
      {
        source: "/blog/siber-guvenlik-tehditleri-ve-korunma-yontemleri-2025-8865",
        destination: "/blog",
        permanent: true,
      },
      // Eski WordPress sayfaları
      {
        source: "/1-sanallastirma.html",
        destination: "/hizmetlerimiz",
        permanent: true,
      },
      // Eski ASP sitesinden kalan ve hâlâ arama indekslerinde duran adresler.
      // 404 döndükleri için link değeri akmıyordu; kalıcı yönlendirmeyle karşılıklarına bağlanır.
      {
        source: "/indexe.asp",
        destination: "/en",
        permanent: true,
      },
      {
        source: "/index.asp",
        destination: "/",
        permanent: true,
      },
      {
        source: "/Referanslar.asp",
        destination: "/referanslarimiz",
        permanent: true,
      },
      {
        source: "/Ag-guvenligi-cozumleri.asp",
        destination: "/cozumlerimiz/ag-ve-internet-guvenligi-cozumleri",
        permanent: true,
      },
      {
        source: "/hizmetler:n(\\d*).html",
        destination: "/hizmetlerimiz",
        permanent: true,
      },
      {
        source: "/index.html",
        destination: "/",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path(.*)",
        headers: securityHeaders,
      },
    ];
  },
};

export default nextConfig;
