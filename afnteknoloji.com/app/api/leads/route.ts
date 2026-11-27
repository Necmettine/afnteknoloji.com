import { NextRequest, NextResponse } from "next/server";

import { anahtarDogrula, basarisizDenemeFreni, type YetkiSonucu } from "@/lib/api-auth";
import { storeLead, getAllLeads, deleteLead } from "@/lib/leads";

/**
 * Lead uc noktasi.
 *
 * POST  - Dis kaynaklardan (Make.com -> Facebook Lead Ads vb.) lead kabul eder.
 * GET   - Kayitli tum leadleri dondurur (/admin/mesajlar paneli bunu kullanir).
 * DELETE- ?id=... ile tek kayit siler.
 *
 * ANAHTAR AYRIMI — 28.11.2026
 * Bu uc nokta eskiden hem LEADS_API_KEY hem BLOG_API_KEY kabul ediyordu.
 * BLOG_API_KEY'in degeri "firma adi + yil" kalibinda, tahmin edilebilir bir
 * dizeydi ve ayni deger
 * Make senaryosu 5036246 modul 31'in header alaninda ve CRM'in appsettings
 * dosyasinda DUZ METIN duruyordu. Yani blog yazisi yayinlamak icin kullanilan,
 * tahmin edilebilir ve uc ayri yerde kopyalanmis bir anahtar, musteri
 * iletisim/kariyer kayitlarini (ad, e-posta, telefon, mesaj) okuma VE SILME
 * yetkisi de veriyordu. Artik:
 *
 *   POST (lead kabul)      -> LEADS_API_KEY        (dis uretici kullanir)
 *   GET/DELETE (kayit oku) -> ADMIN_KEY            (yalnizca insan/panel)
 *
 * BLOG_API_KEY burada ARTIK GECERLI DEGIL. Geri eklemeyin: blog anahtari
 * otomasyon araclarinda dolasir, kisisel veri o siniri gecmemeli (KVKK).
 */

function yanit(sonuc: Exclude<YetkiSonucu, "ok">): NextResponse {
  if (sonuc === "yapilandirilmamis") {
    // Anahtar tanimli degil -> uc nokta KAPALI. Varsayilan parolaya dusme yok.
    return NextResponse.json({ error: "Uc nokta yapilandirilmamis" }, { status: 503 });
  }
  return NextResponse.json({ error: "Yetkisiz" }, { status: 401 });
}

/** Okuma/silme: yalnizca ADMIN_KEY. */
function yoneticiYetkisi(req: NextRequest): YetkiSonucu {
  return anahtarDogrula(req.headers.get("x-api-key"), process.env.ADMIN_KEY);
}

/** Lead kabulu: yalnizca LEADS_API_KEY. */
function ureticiYetkisi(req: NextRequest): YetkiSonucu {
  return anahtarDogrula(req.headers.get("x-api-key"), process.env.LEADS_API_KEY);
}

export async function GET(req: NextRequest) {
  const sonuc = yoneticiYetkisi(req);
  if (sonuc !== "ok") {
    if (sonuc === "yetkisiz" && (await basarisizDenemeFreni(req, "leads-admin"))) {
      return NextResponse.json({ error: "Cok fazla deneme" }, { status: 429 });
    }
    return yanit(sonuc);
  }

  try {
    const leads = await getAllLeads();
    return NextResponse.json(leads, {
      status: 200,
      headers: { "Cache-Control": "no-store" },
    });
  } catch (err) {
    return NextResponse.json({ error: "Sunucu hatası", detail: String(err) }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  const sonuc = yoneticiYetkisi(req);
  if (sonuc !== "ok") {
    if (sonuc === "yetkisiz" && (await basarisizDenemeFreni(req, "leads-admin"))) {
      return NextResponse.json({ error: "Cok fazla deneme" }, { status: 429 });
    }
    return yanit(sonuc);
  }

  const id = req.nextUrl.searchParams.get("id");
  if (!id) {
    return NextResponse.json({ error: "id parametresi gerekli" }, { status: 400 });
  }

  try {
    await deleteLead(id);
    return NextResponse.json({ success: true }, { status: 200 });
  } catch (err) {
    return NextResponse.json({ error: "Sunucu hatası", detail: String(err) }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  const sonuc = ureticiYetkisi(req);
  if (sonuc !== "ok") {
    if (sonuc === "yetkisiz" && (await basarisizDenemeFreni(req, "leads-post"))) {
      return NextResponse.json({ error: "Cok fazla deneme" }, { status: 429 });
    }
    return yanit(sonuc);
  }

  try {
    const body = (await req.json()) as Record<string, unknown>;
    const s = (v: unknown) => (typeof v === "string" ? v.trim() : "");

    const name = s(body.name) || s(body.full_name) || s(body.fullName);
    const email = s(body.email);
    const phone = s(body.phone) || s(body.phone_number) || s(body.phoneNumber);

    if (!name && !email && !phone) {
      return NextResponse.json({ error: "En az ad, e-posta veya telefon gerekli" }, { status: 400 });
    }

    const lead = await storeLead({
      type: "facebook",
      source: s(body.source) || "facebook-lead-ads",
      payload: { name, email, phone, ...body },
    });

    // Satışa anlık bildirim (iletişim formuyla aynı webhook kanalı)
    const webhookUrl = process.env.CONTACT_WEBHOOK_URL;
    if (webhookUrl) {
      try {
        await fetch(webhookUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(lead),
        });
      } catch {
        // bildirim düşse de lead kaydı tamamlanmıştır
      }
    }

    return NextResponse.json({ success: true, id: lead.id }, { status: 201 });
  } catch (err) {
    return NextResponse.json({ error: "Sunucu hatası", detail: String(err) }, { status: 500 });
  }
}
