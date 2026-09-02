import crypto from "crypto";
import { ShieldCheck, Lock } from "lucide-react";

/**
 * Kartla tahsilat — müşteriye görünen ödeme özeti sayfası.
 * Tutar/müşteri bilgisi CRM'in ürettiği linke imzalı gömülüdür (d + s parametreleri);
 * imza LINK_SIGN_KEY ile doğrulanır ki görüntülenen tutar değiştirilemesin.
 * "Öde" butonu afnteknoloji.com üzerinde bankaya imzalı formu üretir. Kart bilgisi
 * yalnızca Akbank 3D Secure sayfasında girilir; müşteri CRM adresine yönlenmez.
 */

export const dynamic = "force-dynamic";

type Payload = { m: string; a: string; t: string; o: string; g?: string };

function verifyAndParse(d?: string, s?: string): Payload | null {
  if (!d || !s) return null;
  const key = process.env.LINK_SIGN_KEY;
  if (!key) return null;
  const expected = crypto.createHmac("sha256", key).update(d).digest("hex");
  const a = Buffer.from(expected, "utf8");
  const b = Buffer.from(s.toLowerCase(), "utf8");
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;
  try {
    const b64 = d.replace(/-/g, "+").replace(/_/g, "/");
    return JSON.parse(Buffer.from(b64, "base64").toString("utf8")) as Payload;
  } catch {
    return null;
  }
}

export default async function OdemePage({
  params,
  searchParams,
}: {
  params: Promise<{ token: string }>;
  searchParams: Promise<{ d?: string; s?: string; hata?: string }>;
}) {
  const { token } = await params;
  const { d, s, hata } = await searchParams;
  const info = verifyAndParse(d, s);
  const kapili = Boolean(info?.g);

  return (
    <main className="bg-[#0A0E1A] min-h-screen flex items-center justify-center px-4 py-16">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-8">
        <div className="mb-6">
          <div className="text-lg font-black text-[#0f172a]">
            AFN <span className="text-[#F5A623]">Teknoloji</span>
          </div>
          <div className="text-sm text-slate-500">Güvenli online ödeme</div>
        </div>

        {info ? (
          <>
            <div className="divide-y divide-slate-100 text-sm">
              <div className="flex justify-between gap-4 py-2.5">
                <span className="text-slate-500">Müşteri</span>
                <span className="font-semibold text-right text-[#0f172a]">{info.m}</span>
              </div>
              {info.a && (
                <div className="flex justify-between gap-4 py-2.5">
                  <span className="text-slate-500">Açıklama</span>
                  <span className="font-semibold text-right text-[#0f172a]">{info.a}</span>
                </div>
              )}
              <div className="flex justify-between gap-4 py-2.5">
                <span className="text-slate-500">Referans</span>
                <span className="font-mono text-right text-[#0f172a]">{info.o}</span>
              </div>
            </div>

            <div className="text-center my-7">
              <div className="text-4xl font-black text-[#0f172a]">
                {Number(info.t).toLocaleString("tr-TR", { minimumFractionDigits: 2 })} ₺
              </div>
              <div className="text-xs text-slate-500 mt-1">Tek çekim</div>
            </div>

            {kapili && hata === "dogrulama" && (
              <div className="mb-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                Girilen bilgiler doğrulanamadı. Lütfen doğrulama bilginizi ve size iletilen
                ödeme kodunu kontrol edip yeniden deneyin.
              </div>
            )}

            <form action="/api/odeme-baslat" method="post">
              <input type="hidden" name="token" value={token} />
              <input type="hidden" name="d" value={d ?? ""} />
              <input type="hidden" name="s" value={s ?? ""} />

              {kapili && (
                <div className="mb-5 space-y-3">
                  <p className="text-xs text-slate-500 leading-relaxed">
                    Güvenliğiniz için ödeme adımı, aşağıdaki iki bilgi doğru girildikten sonra
                    açılır. Ödeme kodu tarafınıza telefon/WhatsApp ile iletilmiştir.
                  </p>
                  <div>
                    <label htmlFor="dogrulama" className="mb-1 block text-xs font-semibold text-slate-600">
                      Doğrulama Bilgisi
                    </label>
                    <input
                      id="dogrulama"
                      name="dogrulama"
                      required
                      autoComplete="off"
                      placeholder="Firmamıza bildirdiğiniz bilgi"
                      className="w-full rounded-xl border border-slate-200 px-4 py-3 text-[#0f172a] outline-none focus:border-green-500"
                    />
                  </div>
                  <div>
                    <label htmlFor="kod" className="mb-1 block text-xs font-semibold text-slate-600">
                      Ödeme Kodu
                    </label>
                    <input
                      id="kod"
                      name="kod"
                      required
                      autoComplete="off"
                      inputMode="numeric"
                      placeholder="Size iletilen 6 haneli kod"
                      className="w-full rounded-xl border border-slate-200 px-4 py-3 tracking-widest text-[#0f172a] outline-none focus:border-green-500"
                    />
                  </div>
                </div>
              )}

              <button type="submit" className="flex items-center justify-center gap-2 w-full bg-green-600 hover:bg-green-700 text-white font-bold rounded-xl py-4 text-lg transition-colors">
                <Lock className="w-5 h-5" /> Kartla Güvenli Öde
              </button>
            </form>
          </>
        ) : (
          <>
            <p className="text-sm text-slate-600 leading-relaxed mb-6">
              Ödeme bilgileri bu bağlantıdan okunamadı. Aşağıdaki düğmeyle ödeme sayfasına
              güvenle devam edebilirsiniz; tutar ve açıklama bir sonraki adımda görüntülenecektir.
            </p>
            <a href="/odeme" className="flex items-center justify-center gap-2 w-full bg-slate-700 hover:bg-slate-800 text-white font-bold rounded-xl py-4 text-lg transition-colors">
              Ödeme Sayfasına Dön
            </a>
          </>
        )}

        <div className="flex items-start gap-2 text-xs text-slate-400 mt-6 leading-relaxed">
          <ShieldCheck className="w-4 h-4 shrink-0 mt-0.5" />
          <span>
            Ödemeniz bankanın 3D Secure korumalı sayfasında alınır. Kart bilgileriniz AFN
            Teknoloji sistemlerinde tutulmaz.
          </span>
        </div>
      </div>
    </main>
  );
}
