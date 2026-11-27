import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import { anahtarDogrula, basarisizDenemeFreni } from "@/lib/api-auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// GET /api/mailing-images?key=...
// public/mailing klasöründeki görselleri canlı listeler (CRM hero havuzu için).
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
    if (await basarisizDenemeFreni(req, "mailing-images")) {
      return NextResponse.json({ error: "Çok fazla deneme." }, { status: 429 });
    }
    return NextResponse.json({ error: "Yetkisiz erişim." }, { status: 401 });
  }

  // Logolar ve kampanyaya özel duyuru banner'ları hariç — sadece genel "mood" hero görselleri.
  // (duyuru*, office1, riskstarama1 üzerlerinde basılı metin/marka olduğu için rastgele hero'ya uygun değil.)
  const exclude = new Set([
    "logo.png",
    "logo.jpg",
    "office1.png",
    "riskstarama1.png",
  ]);
  // .webp bilinçli olarak dışarıda: klasik Outlook (Word motoru) WebP gösteremez, mailde kırık resim çıkar.
  const allowExt = new Set([".png", ".jpg", ".jpeg"]);

  let files: string[] = [];
  try {
    const dir = path.join(process.cwd(), "public", "mailing");
    files = fs
      .readdirSync(dir)
      .filter((f) => allowExt.has(path.extname(f).toLowerCase()))
      .filter((f) => !exclude.has(f.toLowerCase()))
      .filter((f) => !f.toLowerCase().startsWith("duyuru"));
  } catch {
    return NextResponse.json({ success: false, images: [] }, { status: 200 });
  }

  const images = files.map((f) => `https://afnteknoloji.com/mailing/${f}`);
  return NextResponse.json({ success: true, images, total: images.length });
}
