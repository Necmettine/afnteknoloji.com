import crypto from "crypto";

export type PaymentLinkPayload = {
  m: string;
  a: string;
  t: string;
  o: string;
  /** Kapalı devre doğrulama: sha256(doğrulamaBilgisi:ödemeKodu). Boş = kapısız (eski linkler). */
  g?: string;
};

/** CRM'deki AkbankPosService.GateHash ile birebir aynı normalizasyon. */
export function gateHash(dogrulama: string, kod: string) {
  const norm = (s: string) => s.replace(/\s+/g, "").toLowerCase();
  return crypto.createHash("sha256").update(`${norm(dogrulama)}:${norm(kod)}`, "utf8").digest("hex");
}

export type PaymentSession = PaymentLinkPayload & {
  token: string;
  createdAt: string;
};

export type PaymentResult = {
  token: string;
  orderId: string;
  amount: string;
  status: "paid" | "failed" | "signature-error";
  authCode?: string;
  responseCode?: string;
  message?: string;
  processedAt: string;
};

const gatewayUrl =
  process.env.AKBANK_GATEWAY_URL ??
  "https://virtualpospaymentgateway.akbank.com/payhosting";

function sign(value: string, algorithm: string, key: string) {
  return crypto.createHmac(algorithm, key).update(value, "utf8").digest("base64");
}

function secureEqual(left: string, right: string) {
  const a = Buffer.from(left, "utf8");
  const b = Buffer.from(right, "utf8");
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

export function verifyPaymentLink(d?: string, s?: string): PaymentLinkPayload | null {
  const key = process.env.LINK_SIGN_KEY;
  if (!d || !s || !key) return null;

  const expected = crypto.createHmac("sha256", key).update(d, "utf8").digest("hex");
  if (!secureEqual(expected.toLowerCase(), s.toLowerCase())) return null;

  try {
    const decoded = Buffer.from(d.replace(/-/g, "+").replace(/_/g, "/"), "base64").toString("utf8");
    const payload = JSON.parse(decoded) as PaymentLinkPayload;
    const amount = Number(payload.t);
    if (!payload.m || !payload.o || !Number.isFinite(amount) || amount <= 0) return null;
    return payload;
  } catch {
    return null;
  }
}

export function buildHostedPaymentInputs(session: PaymentSession, callbackUrl: string) {
  const merchantSafeId = process.env.AKBANK_MERCHANT_SAFE_ID ?? "";
  const terminalSafeId = process.env.AKBANK_TERMINAL_SAFE_ID ?? "";
  const secretKey = process.env.AKBANK_SECRET_KEY ?? "";
  if (!merchantSafeId || !terminalSafeId || !secretKey) return null;

  const amount = Number(session.t).toFixed(2);
  const randomNumber = crypto.randomBytes(64).toString("hex");
  const requestDateTime = `${new Date().toISOString().slice(0, 19)}.000`;
  const inputs: Record<string, string> = {
    paymentModel: "3D_PAY_HOSTING",
    txnCode: "3000",
    merchantSafeId,
    terminalSafeId,
    orderId: session.o,
    lang: "TR",
    amount,
    currencyCode: "949",
    installCount: "1",
    okUrl: callbackUrl,
    failUrl: callbackUrl,
    randomNumber,
    requestDateTime,
  };

  const hashSource = [
    inputs.paymentModel, inputs.txnCode, inputs.merchantSafeId, inputs.terminalSafeId,
    inputs.orderId, inputs.lang, inputs.amount,
    "", "", "", inputs.currencyCode, inputs.installCount, inputs.okUrl, inputs.failUrl,
    "", "", "", "", "", inputs.randomNumber, inputs.requestDateTime, "",
  ].join("");

  return { gatewayUrl, inputs: { ...inputs, hash: sign(hashSource, "sha512", secretKey) } };
}

export function verifyAkbankCallback(values: Record<string, string>) {
  const secretKey = process.env.AKBANK_SECRET_KEY ?? "";
  const hashParams = values.hashParams ?? "";
  const hash = values.hash ?? "";
  if (!secretKey || !hashParams || !hash) return false;

  const source = hashParams.split("+").map((key) => values[key] ?? "").join("");
  return secureEqual(sign(source, "sha512", secretKey), hash);
}

export function buildResultQuery(result: Omit<PaymentResult, "token" | "processedAt">) {
  const key = process.env.LINK_SIGN_KEY;
  if (!key) throw new Error("LINK_SIGN_KEY tanımlı değil.");

  const payload = Buffer.from(JSON.stringify({
    ok: result.status === "paid" ? 1 : 0,
    t: result.amount,
    o: result.orderId,
    c: result.authCode ?? "",
    e: result.message ?? "",
    r: "",
  }), "utf8").toString("base64url");
  const signature = crypto.createHmac("sha256", key).update(payload, "utf8").digest("hex");
  return `d=${encodeURIComponent(payload)}&s=${signature}`;
}
