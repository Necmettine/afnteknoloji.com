import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Lock, ShieldCheck, CreditCard } from "lucide-react";

export const metadata: Metadata = {
  title: "Online Ödeme | AFN Teknoloji",
  description:
    "AFN Teknoloji güvenli online ödeme sayfası. Fatura ve hizmet bedellerinizi kredi kartı ile 3D Secure korumalı olarak ödeyin.",
};

// Form doğrudan CRM'e gönderilir; ödeme kaydı orada oluşturulur ve müşteri
// Akbank'ın 3D Secure sayfasına yönlendirilir. Kart bilgisi bu siteye HİÇ girmez.
const CRM_CREATE_URL = "https://crm.afnteknoloji.com/Ode/Olustur";

export default async function OnlineOdemePage({
  searchParams,
}: {
  searchParams: Promise<{ hata?: string }>;
}) {
  const { hata } = await searchParams;
  return (
    <main className="min-h-screen bg-[#0A0E1A]">
      <Header />

      <section className="px-4 pt-32 pb-20">
        <div className="mx-auto max-w-2xl">
          <div className="mb-8 text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-green-500/10 border border-green-500/30">
              <CreditCard className="h-7 w-7 text-green-400" />
            </div>
            <h1 className="mb-3 text-4xl font-black text-white">Online Ödeme</h1>
            <p className="text-gray-400">
              Fatura ve hizmet bedellerinizi kredi kartı ile güvenle ödeyin. Ödeme,
              Akbank&apos;ın 3D Secure korumalı sayfasında alınır.
            </p>
          </div>

          {hata === "1" && (
            <div className="mb-6 rounded-xl border border-red-500/30 bg-red-500/10 px-5 py-4 text-sm text-red-300">
              Bilgiler doğrulanamadı. Lütfen firma adınızı (en az 3 karakter) ve tutarı
              kontrol edip yeniden deneyin — kuruş için virgül kullanın (örn: 1250,75).
            </div>
          )}

          <form
            method="post"
            action={CRM_CREATE_URL}
            className="rounded-2xl border border-white/8 bg-white/3 p-6 sm:p-8 space-y-5"
          >
            <div>
              <label htmlFor="musteri" className="mb-1.5 block text-sm font-semibold text-gray-300">
                Firma Adı / Ad Soyad <span className="text-red-400">*</span>
              </label>
              <input
                id="musteri"
                name="musteri"
                required
                minLength={3}
                maxLength={100}
                placeholder="Örn: ABC Bilişim A.Ş."
                className="w-full rounded-xl border border-white/10 bg-[#0A0E1A] px-4 py-3 text-white placeholder-gray-600 outline-none focus:border-[#F5A623]/60"
              />
            </div>

            <div>
              <label htmlFor="aciklama" className="mb-1.5 block text-sm font-semibold text-gray-300">
                Açıklama / Fatura No
              </label>
              <input
                id="aciklama"
                name="aciklama"
                maxLength={200}
                placeholder="Örn: AFK2026... no.lu fatura ödemesi"
                className="w-full rounded-xl border border-white/10 bg-[#0A0E1A] px-4 py-3 text-white placeholder-gray-600 outline-none focus:border-[#F5A623]/60"
              />
            </div>

            <div>
              <label htmlFor="tutar" className="mb-1.5 block text-sm font-semibold text-gray-300">
                Tutar (TL) <span className="text-red-400">*</span>
              </label>
              <input
                id="tutar"
                name="tutar"
                required
                inputMode="decimal"
                pattern="[0-9.,]+"
                placeholder="Örn: 8940,50"
                className="w-full rounded-xl border border-white/10 bg-[#0A0E1A] px-4 py-3 text-white placeholder-gray-600 outline-none focus:border-[#F5A623]/60"
              />
              <p className="mt-1.5 text-xs text-gray-600">Kuruş için virgül kullanın (örn: 1250,75)</p>
            </div>

            {/* Bot koruması — insanlar bu alanı görmez ve doldurmaz */}
            <input type="text" name="web" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

            <button
              type="submit"
              className="w-full rounded-xl bg-green-600 px-6 py-4 text-base font-bold text-white transition-colors hover:bg-green-500"
            >
              🔒 Güvenli Ödeme Adımına Geç
            </button>

            <p className="text-center text-xs leading-relaxed text-gray-500">
              &quot;Güvenli Ödeme Adımına Geç&quot; butonuna bastığınızda kart bilgilerinizi
              gireceğiniz Akbank 3D Secure sayfasına yönlendirilirsiniz.
            </p>
          </form>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="flex items-start gap-3 rounded-2xl border border-white/8 bg-white/3 p-5">
              <Lock className="mt-0.5 h-5 w-5 flex-shrink-0 text-green-400" />
              <div>
                <div className="mb-1 text-sm font-bold text-white">256-bit SSL Şifreleme</div>
                <p className="text-xs leading-relaxed text-gray-500">
                  Bu sayfa geçerli bir SSL sertifikası ile korunur; tüm veriler şifreli
                  bağlantı üzerinden iletilir.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3 rounded-2xl border border-white/8 bg-white/3 p-5">
              <ShieldCheck className="mt-0.5 h-5 w-5 flex-shrink-0 text-blue-400" />
              <div>
                <div className="mb-1 text-sm font-bold text-white">3D Secure Doğrulama</div>
                <p className="text-xs leading-relaxed text-gray-500">
                  Ödeme, bankanızın SMS doğrulamalı 3D Secure sayfasında tamamlanır. Kart
                  bilgileriniz sistemlerimizde saklanmaz.
                </p>
              </div>
            </div>
          </div>

          <p className="mt-8 text-center text-xs text-gray-600">
            Sorularınız için: <a href="tel:+902165725040" className="text-gray-400 hover:text-[#F5A623]">+90 216 572 50 40</a> ·{" "}
            <a href="mailto:muhasebe@afnteknoloji.com" className="text-gray-400 hover:text-[#F5A623]">muhasebe@afnteknoloji.com</a> ·{" "}
            <a href="/gizlilik-politikasi" className="text-gray-400 hover:text-[#F5A623]">Gizlilik Politikası</a>
          </p>
        </div>
      </section>

      <Footer />
    </main>
  );
}
