import { NextRequest, NextResponse } from "next/server";
import { storeLead } from "@/lib/leads";

/**
 * Dış kaynaklardan (Make.com → Facebook Lead Ads vb.) lead kabul eden uç nokta.
 * Kimlik doğrulama: "x-api-key" başlığı LEADS_API_KEY ortam değişkeniyle eşleşmeli.
 * Gövde esnektir; ad/e-posta/telefon yaygın alan adlarıyla normalize edilir,
 * geri kalan her alan olduğu gibi payload'a yazılır (admin/leads panelinde görünür).
 */
export async function POST(req: NextRequest) {
  const apiKey = process.env.LEADS_API_KEY;
  if (!apiKey || req.headers.get("x-api-key") !== apiKey) {
    return NextResponse.json({ error: "Yetkisiz" }, { status: 401 });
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
