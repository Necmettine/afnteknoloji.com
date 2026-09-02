import { NextRequest, NextResponse } from "next/server";
import { kvSet } from "@/lib/redis";
import { buildHostedPaymentInputs, gateHash, PaymentSession, verifyPaymentLink } from "@/lib/payment";
import crypto from "crypto";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function htmlEncode(value: string) {
  return value.replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char] ?? char);
}

export async function POST(request: NextRequest) {
  const form = await request.formData();
  const token = String(form.get("token") ?? "");
  const payload = verifyPaymentLink(String(form.get("d") ?? ""), String(form.get("s") ?? ""));
  if (!/^[0-9a-f-]{36}$/i.test(token) || !payload) {
    return NextResponse.json({ error: "Geçersiz veya süresi dolmuş ödeme bağlantısı." }, { status: 400 });
  }

  // Kapalı devre doğrulama (banka şartı): linkteki g özeti, müşterinin girdiği
  // doğrulama bilgisi + ödeme kodundan yeniden hesaplanıp eşleşmezse banka adımı AÇILMAZ.
  if (payload.g) {
    const girilen = gateHash(String(form.get("dogrulama") ?? ""), String(form.get("kod") ?? ""));
    const beklenen = Buffer.from(payload.g.toLowerCase(), "utf8");
    const hesap = Buffer.from(girilen, "utf8");
    if (beklenen.length !== hesap.length || !crypto.timingSafeEqual(beklenen, hesap)) {
      const back = new URL(`/odeme/${token}`, request.url);
      back.searchParams.set("d", String(form.get("d") ?? ""));
      back.searchParams.set("s", String(form.get("s") ?? ""));
      back.searchParams.set("hata", "dogrulama");
      return NextResponse.redirect(back, { status: 303 });
    }
  }

  const session: PaymentSession = { ...payload, token, createdAt: new Date().toISOString() };
  const callbackUrl = `https://afnteknoloji.com/api/odeme-sonuc?t=${encodeURIComponent(token)}`;
  const hosted = buildHostedPaymentInputs(session, callbackUrl);
  if (!hosted) {
    return NextResponse.json({ error: "Ödeme sistemi henüz yapılandırılmadı." }, { status: 503 });
  }

  await kvSet(`payment:session:${token}`, session);
  const hiddenFields = Object.entries(hosted.inputs)
    .map(([name, value]) => `<input type="hidden" name="${htmlEncode(name)}" value="${htmlEncode(value)}" />`)
    .join("");

  return new NextResponse(`<!doctype html><html lang="tr"><head><meta charset="utf-8" /><meta name="viewport" content="width=device-width,initial-scale=1" /><title>Bankaya yönlendiriliyorsunuz</title></head><body><form id="payment" method="post" action="${htmlEncode(hosted.gatewayUrl)}">${hiddenFields}</form><script>document.getElementById('payment').submit()</script></body></html>`, {
    headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" },
  });
}
