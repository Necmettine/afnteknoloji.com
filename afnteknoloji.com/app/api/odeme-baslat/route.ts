import { NextRequest, NextResponse } from "next/server";
import { kvSet } from "@/lib/redis";
import { buildHostedPaymentInputs, PaymentSession, verifyPaymentLink } from "@/lib/payment";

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
