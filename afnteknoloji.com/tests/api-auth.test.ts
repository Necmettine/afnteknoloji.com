import { describe, expect, it } from "vitest";

import { anahtarDogrula, istemciIp, sabitZamanEsit } from "../lib/api-auth";

/**
 * Bu testler tek bir ozelligi koruyor: ANAHTAR TANIMSIZSA KAPI KAPALI KALIR.
 *
 * 28.11.2026 oncesinde alti uc nokta `process.env.BLOG_API_KEY ?? "afn2024"`
 * yaziyordu; ortam degiskeni eksik kalan her ortamda (yeni proje, preview,
 * yanlis yazilmis isim) uc noktalar sabit bir varsayilan parolayla aciliyordu.
 * Asagidaki "yapilandirilmamis" testleri silinirse o hata geri gelebilir.
 */
describe("anahtarDogrula", () => {
  it("beklenen anahtar hic tanimli degilse yapilandirilmamis doner (varsayilana DUSMEZ)", () => {
    expect(anahtarDogrula("herhangi-bir-deger", undefined)).toBe("yapilandirilmamis");
    expect(anahtarDogrula("herhangi-bir-deger", "")).toBe("yapilandirilmamis");
    expect(anahtarDogrula("herhangi-bir-deger", undefined, null, "")).toBe("yapilandirilmamis");
  });

  it("gelen anahtar yoksa yetkisiz doner", () => {
    expect(anahtarDogrula(null, "gercek-anahtar")).toBe("yetkisiz");
    expect(anahtarDogrula(undefined, "gercek-anahtar")).toBe("yetkisiz");
    expect(anahtarDogrula("", "gercek-anahtar")).toBe("yetkisiz");
  });

  it("yanlis anahtar yetkisiz, dogru anahtar ok doner", () => {
    expect(anahtarDogrula("yanlis", "gercek-anahtar")).toBe("yetkisiz");
    expect(anahtarDogrula("gercek-anahtar", "gercek-anahtar")).toBe("ok");
  });

  it("birden fazla gecerli anahtar verilebilir, bos olanlar yok sayilir", () => {
    expect(anahtarDogrula("ikinci", undefined, "ikinci")).toBe("ok");
    expect(anahtarDogrula("ucuncu", "birinci", "", "ucuncu")).toBe("ok");
    expect(anahtarDogrula("yok", "birinci", "ikinci")).toBe("yetkisiz");
  });

  it("bir harfi bile farkli anahtar gecmez", () => {
    expect(anahtarDogrula("Gercek-anahtar", "gercek-anahtar")).toBe("yetkisiz");
    expect(anahtarDogrula("gercek-anahtar ", "gercek-anahtar")).toBe("yetkisiz");
  });
});

describe("sabitZamanEsit", () => {
  it("farkli uzunlukta dizelerde istisna atmaz, false doner", () => {
    expect(sabitZamanEsit("kisa", "cok-daha-uzun-bir-dize")).toBe(false);
  });

  it("ayni dizede true doner", () => {
    expect(sabitZamanEsit("ayni", "ayni")).toBe(true);
  });
});

describe("istemciIp", () => {
  it("x-forwarded-for'un ILK elemanini alir (Vercel zinciri)", () => {
    const req = new Request("https://ornek.test/", {
      headers: { "x-forwarded-for": "203.0.113.9, 70.41.3.18, 150.172.238.178" },
    });
    expect(istemciIp(req)).toBe("203.0.113.9");
  });

  it("baslik yoksa sabit bir degere duser (rate-limit kovasi cokmesin)", () => {
    expect(istemciIp(new Request("https://ornek.test/"))).toBe("bilinmeyen");
  });
});
