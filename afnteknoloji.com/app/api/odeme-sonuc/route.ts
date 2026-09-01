import { NextRequest, NextResponse } from "next/server";
import { kvGet, kvSet } from "@/lib/redis";
import { buildResultQuery, PaymentResult, PaymentSession, verifyAkbankCallback } from "@/lib/payment";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  const token = request.nextUrl.searchParams.get("t") ?? "";
  const session = await kvGet<PaymentSession>(`payment:session:${token}`);
  if (!session) return new NextResponse("Geçersiz ödeme oturumu.", { status: 400 });

  const form = await request.formData();
  const values = Object.fromEntries([...form.entries()].map(([key, value]) => [key, String(value)]));
  const verified = verifyAkbankCallback(values);
  const success = verified && values.responseCode === "VPS-0000" && values.orderId === session.o && Number(values.amount) === Number(session.t);
  const result: PaymentResult = {
    token,
    orderId: session.o,
    amount: Number(session.t).toFixed(2),
    status: success ? "paid" : verified ? "failed" : "signature-error",
    authCode: values.authCode || undefined,
    responseCode: values.responseCode || undefined,
    message: success ? undefined : (verified ? (values.responseMessage || "Ödeme tamamlanamadı.") : "Ödeme doğrulanamadı."),
    processedAt: new Date().toISOString(),
  };
  await kvSet(`payment:result:${token}`, result);

  const query = buildResultQuery(result);
  return NextResponse.redirect(new URL(`/odeme/sonuc?${query}`, request.url), { status: 303 });
}
