import type { MetadataRoute } from "next";
import { hizmetler, cozumler } from "@/lib/content";
import { getAllPosts } from "@/lib/blog";

const BASE_URL = "https://afnteknoloji.com";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes = [
    // Ana sayfalar
    "",
    "/blog",
    "/cozumlerimiz",
    "/destek",
    "/fortinet",
    "/gizlilik-politikasi",
    "/guvenlik-yazilimlari",
    "/hakkimizda",
    "/hizmetlerimiz",
    "/huawei",
    "/iletisim",
    "/kurumsal-it-destek",
    "/is-ortaklarimiz",
    "/kariyer",
    "/microsoft-365",
    "/referanslarimiz",
    "/veeam",
    "/vmware",
    "/zimbra",
    // Marka sayfaları
    "/dell",
    "/hpe",
    "/cisco",
    "/sophos",
    "/ibm-lenovo",
    "/zyxel",
    "/aruba",
    "/asus",
    "/samsung",
    "/adobe",
    "/autocad",
    // Ürün sayfaları
    "/shamashai",
    "/afnriskscan",
    // Çözümler statik sayfaları
    "/cozumlerimiz/mobil-cozumler",
    "/cozumlerimiz/veri-tekillestirme",
    // Hizmetler statik sayfaları (hizmetler objesinde olmayan)
    "/hizmetlerimiz/sosyal-medya-yonetimi",
    "/hizmetlerimiz/web-tasarim",
    "/hizmetlerimiz/yazilim-gelistirme",
    // İngilizce sayfalar
    "/en",
    "/en/hakkimizda",
    "/en/hizmetlerimiz",
    "/en/cozumlerimiz",
    "/en/iletisim",
    "/en/referanslarimiz",
    "/en/fortinet",
    "/en/guvenlik-yazilimlari",
    "/en/huawei",
    "/en/microsoft-365",
    "/en/veeam",
    "/en/vmware",
    "/en/zimbra",
    "/en/cozumlerimiz/mobil-cozumler",
    "/en/cozumlerimiz/veri-tekillestirme",
    "/en/afnriskscan",
  ];

  const hizmetRoutes = Object.keys(hizmetler).map((slug) => `/hizmetlerimiz/${slug}`);
  const hizmetRoutesEn = Object.keys(hizmetler).map((slug) => `/en/hizmetlerimiz/${slug}`);

  const excludedCozumSlugs = ["microsoft-365", "guvenlik-yazilimlari", "mobil-cozumler", "veri-tekillestirme", "afnriskscan", "shamashai"];
  const cozumRoutes = Object.keys(cozumler)
    .filter((slug) => !excludedCozumSlugs.includes(slug))
    .map((slug) => `/cozumlerimiz/${slug}`);
  const cozumRoutesEn = Object.keys(cozumler)
    .filter((slug) => !excludedCozumSlugs.includes(slug))
    .map((slug) => `/en/cozumlerimiz/${slug}`);

  // Blog postları — sadece mevcut (Redis + statik) postların slug'larını ekle
  let blogRoutes: string[] = [];
  try {
    const posts = await getAllPosts();
    blogRoutes = posts.map((post) => `/blog/${post.slug}`);
  } catch {
    // Redis hatası durumunda blog rotaları boş kalır, diğer sayfalar etkilenmez
  }

  const allRoutes = [
    ...staticRoutes,
    ...hizmetRoutes,
    ...hizmetRoutesEn,
    ...cozumRoutes,
    ...cozumRoutesEn,
    ...blogRoutes,
  ];

  return allRoutes.map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: new Date(),
    changeFrequency: route.startsWith("/blog/") ? "monthly" : "weekly",
    priority:
      route === ""
        ? 1
        : route === "/iletisim" || route === "/hizmetlerimiz" || route === "/cozumlerimiz"
        ? 0.9
        : route.startsWith("/en/")
        ? 0.6
        : route.startsWith("/blog/")
        ? 0.7
        : 0.7,
  }));
}
