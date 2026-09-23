import type { MetadataRoute } from "next";

const baseUrl = "https://risktarama.com.tr";
const lastModified = new Date("2026-05-23T00:00:00.000Z");

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/en",
    "/afnriskscan-ce",
    "/ornek-rapor",
    "/rapor-yorum",
    "/zafiyet-tarama",
    "/ic-ag-tarama",
    "/dis-yuzey-analizi",
    "/kurumsal-risk-analizi",
    "/siber-risk-raporu",
    "/ai-destekli-zafiyet-raporu",
    "/m365-guvenlik-denetimi",
    "/active-directory-risk-analizi",
    "/firewall-audit",
    "/veeam-yedekleme-denetimi",
    "/nas-guvenlik-denetimi",
    "/smb-rdp-guvenlik-taramasi",
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.75,
  }));
}
