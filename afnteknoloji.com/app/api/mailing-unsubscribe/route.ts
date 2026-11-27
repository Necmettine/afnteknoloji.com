import { NextRequest, NextResponse } from "next/server";
import { kvGet, kvSet } from "@/lib/redis";
import { anahtarDogrula, basarisizDenemeFreni } from "@/lib/api-auth";

const KEY = "mail:unsubscribed";

async function getList(): Promise<string[]> {
  return (await kvGet<string[]>(KEY)) ?? [];
}

function isValidEmail(value?: string | null) {
  if (!value) return false;
  const email = value.trim().toLowerCase();
  if (email.includes("{") || email.includes("}") || email.includes("contactemail")) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// POST /api/mailing-unsubscribe  { email }  → aboneliği iptal et
// GET  /api/mailing-unsubscribe?email=...   → kontrol et
// GET  /api/mailing-unsubscribe?action=list&key=... → tüm liste (admin)

export async function POST(req: NextRequest) {
  try {
    const { email } = await req.json() as { email?: string };
    if (!email) return NextResponse.json({ error: "E-posta gerekli." }, { status: 400 });

    const normalized = email.trim().toLowerCase();
    if (!isValidEmail(normalized)) {
      return NextResponse.json({ error: "Geçerli bir e-posta adresi bulunamadı." }, { status: 400 });
    }

    const list = await getList();

    if (!list.includes(normalized)) {
      list.push(normalized);
      await kvSet(KEY, list);
    }

    return NextResponse.json({ success: true, message: "Listeden çıkarıldınız." });
  } catch (err) {
    return NextResponse.json({ error: String(err) }, { status: 500 });
  }
}

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const action = searchParams.get("action");

  // Admin liste
  if (action === "list") {
    const key = searchParams.get("key");
    // 28.11.2026: `?? "afn2024"` kaldirildi — anahtar tanimsizsa uc nokta KAPALI.
    const yetki = anahtarDogrula(key, process.env.BLOG_API_KEY);
    if (yetki === "yapilandirilmamis") {
      return NextResponse.json({ error: "Uç nokta yapılandırılmamış." }, { status: 503 });
    }
    if (yetki !== "ok") {
      if (await basarisizDenemeFreni(req, "mailing-unsubscribe")) {
        return NextResponse.json({ error: "Çok fazla deneme." }, { status: 429 });
      }
      return NextResponse.json({ error: "Yetkisiz." }, { status: 401 });
    }
    const list = await getList();
    return NextResponse.json({ success: true, list, total: list.length });
  }

  // Admin: listeden çıkar (yeniden abone et) — action=remove&email=...&key=...
  if (action === "remove") {
    const key = searchParams.get("key");
    const yetki = anahtarDogrula(key, process.env.BLOG_API_KEY);
    if (yetki === "yapilandirilmamis") {
      return NextResponse.json({ error: "Uç nokta yapılandırılmamış." }, { status: 503 });
    }
    if (yetki !== "ok") {
      if (await basarisizDenemeFreni(req, "mailing-unsubscribe")) {
        return NextResponse.json({ error: "Çok fazla deneme." }, { status: 429 });
      }
      return NextResponse.json({ error: "Yetkisiz." }, { status: 401 });
    }
    const target = searchParams.get("email")?.trim().toLowerCase();
    if (!target) return NextResponse.json({ error: "E-posta gerekli." }, { status: 400 });
    const list = await getList();
    const next = list.filter((e) => (e ?? "").trim().toLowerCase() !== target);
    await kvSet(KEY, next);
    return NextResponse.json({ success: true, removed: list.length - next.length, total: next.length });
  }

  // Tek email kontrol
  const email = searchParams.get("email")?.trim().toLowerCase();
  if (!email) return NextResponse.json({ error: "E-posta gerekli." }, { status: 400 });
  if (!isValidEmail(email)) {
    return NextResponse.json({ error: "Geçerli bir e-posta adresi bulunamadı." }, { status: 400 });
  }

  const list = await getList();
  return NextResponse.json({ success: true, email, unsubscribed: list.includes(email) });
}
