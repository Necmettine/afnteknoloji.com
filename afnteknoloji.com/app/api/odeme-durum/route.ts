import { NextRequest, NextResponse } from "next/server";
import { kvGet } from "@/lib/redis";
import { PaymentResult } from "@/lib/payment";

export const runtime = "nodejs";

export async function GET(request: NextRequest) {
  // Ayrı ödeme anahtarı tanımlanabilir; mevcut teklif-yanıt anahtarı ilk geçişte
  // geriye dönük uyumluluk sağlar. Bu değerlerin hiçbiri tarayıcıya gönderilmez.
  const configuredKey = process.env.PAYMENT_SYNC_API_KEY || process.env.OFFER_RESPONSE_API_KEY;
  const key = request.headers.get("x-api-key") ?? "";
  if (!configuredKey || key !== configuredKey) {
    return NextResponse.json({ error: "Yetkisiz istek" }, { status: 401 });
  }

  const token = request.nextUrl.searchParams.get("token") ?? "";
  if (!/^[0-9a-f-]{36}$/i.test(token)) return NextResponse.json({ error: "Geçersiz token" }, { status: 400 });

  const result = await kvGet<PaymentResult>(`payment:result:${token}`);
  return NextResponse.json(result ? { found: true, result } : { found: false });
}
