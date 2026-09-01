import crypto from "crypto";
import { CheckCircle2, XCircle, ShieldCheck } from "lucide-react";

/**
 * Ödeme sonucu — müşteriye afnteknoloji.com altında gösterilir.
 * Sonuç verisi (başarı, tutar, referans, onay kodu) CRM tarafından imzalanıp
 * yönlendirme sorgusunda taşınır; imza LINK_SIGN_KEY ile doğrulanır.
 */

export const dynamic = "force-dynamic";

type Result = { ok: number; t: string; o: string; c?: string; e?: string; r?: string };

function verifyAndParse(d?: string, s?: string): Result | null {
  if (!d || !s) return null;
  const key = process.env.LINK_SIGN_KEY;
  if (!key) return null;
  const expected = crypto.createHmac("sha256", key).update(d).digest("hex");
  const a = Buffer.from(expected, "utf8");
  const b = Buffer.from(s.toLowerCase(), "utf8");
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;
  try {
    const b64 = d.replace(/-/g, "+").replace(/_/g, "/");
    return JSON.parse(Buffer.from(b64, "base64").toString("utf8")) as Result;
  } catch {
    return null;
  }
}

export default async function OdemeSonucPage({
  searchParams,
}: {
  searchParams: Promise<{ d?: string; s?: string }>;
}) {
  const { d, s } = await searchParams;
  const r = verifyAndParse(d, s);

  return (
    <main className="bg-[#0A0E1A] min-h-screen flex items-center justify-center px-4 py-16">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-8 text-center">
        <div className="text-lg font-black text-[#0f172a] mb-6 text-left">
          AFN <span className="text-[#F5A623]">Teknoloji</span>
        </div>

        {!r ? (
          <>
            <XCircle className="w-14 h-14 text-red-500 mx-auto mb-4" />
            <h1 className="text-xl font-bold text-[#0f172a] mb-2">Sonuç görüntülenemedi</h1>
            <p className="text-sm text-slate-600">
              Ödeme durumunuzu öğrenmek için bizimle iletişime geçebilirsiniz: 0216 572 50 40
            </p>
          </>
        ) : r.ok === 1 ? (
          <>
            <CheckCircle2 className="w-14 h-14 text-green-600 mx-auto mb-4" />
            <h1 className="text-xl font-bold text-[#0f172a] mb-1">Ödemeniz alındı, teşekkürler!</h1>
            <div className="text-3xl font-black text-[#0f172a] mt-4">
              {Number(r.t).toLocaleString("tr-TR", { minimumFractionDigits: 2 })} ₺
            </div>
            <div className="text-xs text-slate-400 mt-1 mb-5">
              Referans: {r.o}
              {r.c ? ` · Onay kodu: ${r.c}` : ""}
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">
              Ödeme onayınız alındı. Kayıtlarımız en kısa sürede güncellenecektir.
              <br />
              Bizi tercih ettiğiniz için teşekkür ederiz.
            </p>
          </>
        ) : (
          <>
            <XCircle className="w-14 h-14 text-red-500 mx-auto mb-4" />
            <h1 className="text-xl font-bold text-[#0f172a] mb-1">Ödeme tamamlanamadı</h1>
            <div className="text-3xl font-black text-[#0f172a] mt-4">
              {Number(r.t).toLocaleString("tr-TR", { minimumFractionDigits: 2 })} ₺
            </div>
            <div className="text-xs text-slate-400 mt-1 mb-4">Referans: {r.o}</div>
            {r.e && (
              <div className="bg-red-50 text-red-700 text-sm rounded-xl px-4 py-2.5 mb-4">{r.e}</div>
            )}
            <p className="text-sm text-slate-600 leading-relaxed mb-5">
              Kartınızdan çekim yapılmadı. Dilerseniz tekrar deneyebilir
              <br />
              ya da bizi arayabilirsiniz: 0216 572 50 40
            </p>
            {r.r && (
              <a
                href={r.r}
                className="inline-block bg-[#0f172a] hover:bg-[#1e293b] text-white font-bold rounded-xl px-8 py-3 transition-colors"
              >
                Tekrar Dene
              </a>
            )}
          </>
        )}

        <div className="flex items-start gap-2 text-xs text-slate-400 mt-7 leading-relaxed text-left">
          <ShieldCheck className="w-4 h-4 shrink-0 mt-0.5" />
          <span>Ödemeler Akbank 3D Secure altyapısıyla alınır. Kart bilgileriniz saklanmaz.</span>
        </div>
      </div>
    </main>
  );
}
