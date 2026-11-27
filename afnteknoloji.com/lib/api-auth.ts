import { createHash, timingSafeEqual } from "crypto";

import { getRedis } from "./redis";

/**
 * API anahtari dogrulama ve kaba-kuvvet frenleme — tek yerde.
 *
 * 28.11.2026'da yazildi. Oncesinde her uc nokta kendi kontrolunu kendisi
 * yapiyordu ve altı tanesi `process.env.BLOG_API_KEY ?? "afn2024"` sekilindeydi:
 * ortam degiskeni bir sebeple tanimsiz kalsa (yeni Vercel projesi, preview
 * ortami, yanlis yazilmis isim) uc nokta "afn2024" ile ACILIYORDU. Guvenlik
 * kontrolunun dogru yonu KAPALI dusmektir — bu dosya onu zorunlu kilar:
 * anahtar tanimli degilse yanit 503, asla "varsayilan parola" degil.
 *
 * Kurallar:
 *  - Anahtar yoksa -> "yapilandirilmamis" (503). Varsayilan deger YOK.
 *  - Karsilastirma sabit zamanli. Query string'ten gelen anahtarlar icin
 *    zamanlama saldirisi pratikte zor ama bedava onlem.
 *  - Sadece BASARISIZ denemeler sayilir; mesru istemci (Make, CRM, panel)
 *    hiçbir zaman frene takilmaz.
 */

export type YetkiSonucu = "ok" | "yapilandirilmamis" | "yetkisiz";

/** sha256'ya indirip karsilastirir: timingSafeEqual farkli uzunlukta istisna atar. */
export function sabitZamanEsit(a: string, b: string): boolean {
  const ha = createHash("sha256").update(a, "utf8").digest();
  const hb = createHash("sha256").update(b, "utf8").digest();
  return timingSafeEqual(ha, hb);
}

/**
 * Gelen anahtari beklenen anahtar(lar)la karsilastirir.
 * Beklenenlerin hepsi bos/tanimsizsa "yapilandirilmamis" doner — 401 DEGIL,
 * cunku bu bir yetki sorunu degil, dagitim hatasidir ve sessizce acilmamali.
 */
export function anahtarDogrula(
  gelen: string | null | undefined,
  ...beklenenler: Array<string | undefined | null>
): YetkiSonucu {
  const gecerliler = beklenenler.filter(
    (k): k is string => typeof k === "string" && k.length > 0,
  );
  if (gecerliler.length === 0) return "yapilandirilmamis";
  if (!gelen) return "yetkisiz";
  return gecerliler.some((k) => sabitZamanEsit(gelen, k)) ? "ok" : "yetkisiz";
}

/** Vercel arkasinda gercek istemci IP'si x-forwarded-for'un ilk elemanidir. */
export function istemciIp(req: Request): string {
  const xff = req.headers.get("x-forwarded-for");
  if (xff) {
    const ilk = xff.split(",")[0]?.trim();
    if (ilk) return ilk;
  }
  return req.headers.get("x-real-ip")?.trim() || "bilinmeyen";
}

/**
 * Basarisiz yetki denemelerini Redis'te sayar. Esik asilirsa true doner ve
 * cagiran taraf 429 dondurur.
 *
 * Redis'e ulasilamazsa FREN ACILIR (false doner). Bilincli tercih: fren bir
 * kullanilabilirlik mekanizmasi, kimlik dogrulama degil — Redis dustugunde
 * mesru trafigi kesmek, yetkisiz denemeleri saymaktan daha pahaliya gelir.
 * Asil kapi `anahtarDogrula` ve o KAPALI dusuyor.
 */
export async function basarisizDenemeFreni(
  req: Request,
  kova: string,
  esik = 12,
  pencereSn = 600,
): Promise<boolean> {
  try {
    const redis = getRedis();
    const anahtar = `ratelimit:${kova}:${istemciIp(req)}`;
    const sayi = await redis.incr(anahtar);
    if (sayi === 1) await redis.expire(anahtar, pencereSn);
    return sayi > esik;
  } catch {
    return false;
  }
}
