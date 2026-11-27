import { NextRequest, NextResponse } from "next/server";
import { hizmetler, cozumler } from "@/lib/content";
import { anahtarDogrula, basarisizDenemeFreni } from "@/lib/api-auth";

// GET /api/site-context?key=...
// CRM tarafından AI prompt zenginleştirmek için çağrılır
export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const key = searchParams.get("key");
  const yetki = anahtarDogrula(key, process.env.BLOG_API_KEY);
  if (yetki === "yapilandirilmamis") {
    // 28.11.2026: eskiden burada `?? "afn2024"` vardi; BLOG_API_KEY tanimsizsa
    // uc nokta sabit bir varsayilan parolayla ACILIYORDU. Artik KAPALI dusuyor.
    return NextResponse.json({ error: "Uç nokta yapılandırılmamış." }, { status: 503 });
  }
  if (yetki !== "ok") {
    if (await basarisizDenemeFreni(req, "site-context")) {
      return NextResponse.json({ error: "Çok fazla deneme." }, { status: 429 });
    }
    return NextResponse.json({ error: "Yetkisiz." }, { status: 401 });
  }

  const services = Object.entries(hizmetler).map(([slug, s]) => ({
    slug, title: s.title, desc: s.desc,
  }));

  const solutions = Object.entries(cozumler).map(([slug, s]) => ({
    slug, title: s.title, desc: s.desc,
  }));

  return NextResponse.json({
    company: {
      name: "AFN Teknoloji Bilişim Destek ve Dan. Hiz. Tic. Ltd. Şti.",
      shortName: "AFN Teknoloji",
      tagline: "Kurumsal Bilişim Desteğiniz",
      website: "https://afnteknoloji.com",
      phone: "+90 216 572 50 40",
      email: "satis@afnteknoloji.com",
      location: "Maltepe / İstanbul",
      description: "Kurumsal BT altyapısı, güvenlik, sanallaştırma, yedekleme ve ağ çözümleri alanında 15+ yıllık deneyime sahip Türkiye merkezli BT hizmet şirketi.",
      notOffered: [
        "Eğitim ve kurs hizmetleri",
        "Mobil uygulama geliştirme",
        "Dijital pazarlama",
        "E-ticaret yazılımı",
        "Grafik tasarım",
      ],
      partners: ["VMware", "Veeam", "Fortinet", "HP", "Dell", "Microsoft", "Aruba", "Sophos"],
      products: ["AFN RiskScan (risktarama.com.tr)"],
    },
    services,
    solutions,
  });
}
