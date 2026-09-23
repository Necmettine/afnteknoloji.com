import type { Metadata } from "next";
import { ArrowRight, CheckCircle2, Clock, HeadphonesIcon, MapPin, Phone, ShieldCheck, Users } from "lucide-react";

import ContactForm from "@/components/ContactForm";
import FAQSchema from "@/components/FAQSchema";
import Footer from "@/components/Footer";
import Header from "@/components/Header";

// Google Ads acilis sayfasi. Reklamlar daha once dogrudan /iletisim'e (bos form)
// gidiyordu; ziyaretcinin ortalama etkileşim suresi 2 saniyeydi. Bu sayfa arama
// niyetini karsilayip formu ayni ekranda tutuyor.
export const metadata: Metadata = {
  title: "İstanbul Kurumsal IT Destek | Dış Kaynak BT Hizmeti | AFN Teknoloji",
  description:
    "İstanbul'da kurumsal IT destek ve dış kaynak BT hizmeti: yerinde ve uzaktan destek, sunucu ve ağ yönetimi, 7/24 teknik destek. 2008'den beri 500+ kurumsal müşteri.",
  alternates: { canonical: "https://afnteknoloji.com/kurumsal-it-destek" },
};

const heroBenefits = [
  "Yerinde ve uzaktan destek — İstanbul genelinde, tüm Türkiye'ye",
  "Sunucu, ağ, güvenlik duvarı ve yedekleme tek elden yönetilir",
  "Aylık sabit bakım anlaşması: sürpriz fatura yok",
  "Microsoft, Fortinet, VMware, Veeam ve Huawei yetkili çözüm ortağı",
];

const proof = [
  { icon: Clock, value: "2008", label: "Kuruluş yılı" },
  { icon: Users, value: "500+", label: "Kurumsal müşteri" },
  { icon: HeadphonesIcon, value: "7/24", label: "Teknik destek" },
  { icon: MapPin, value: "3 Ofis", label: "Maltepe · Beylikdüzü · Malkara" },
];

const scope = [
  {
    title: "Kullanıcı ve yardım masası",
    text: "Çalışanlarınızın günlük bilgisayar, yazıcı, e-posta ve uygulama sorunları tek numaradan karşılanır. Talep kaydı açılır, kim baktı ve ne yapıldı kayıt altına alınır.",
  },
  {
    title: "Sunucu ve sanallaştırma",
    text: "Fiziksel ve sanal sunucularınızın kurulumu, güncellemesi, performans izlemesi ve kapasite planlaması. VMware ve Hyper-V ortamlarında sanallaştırma yönetimi.",
  },
  {
    title: "Ağ ve güvenlik",
    text: "Güvenlik duvarı, VPN, switch ve kablosuz ağ yapılandırması; segmentasyon, uzaktan erişim ve internet güvenliği. Fortinet ürünlerinde yetkili çözüm ortağıyız.",
  },
  {
    title: "Yedekleme ve iş sürekliliği",
    text: "Veeam ile yedekleme kurgusu, geri dönüş testleri ve felaket senaryosu planlaması. Yedeğin alındığını değil, geri döndüğünü doğrularız.",
  },
  {
    title: "Microsoft 365 ve e-posta",
    text: "Lisans yönetimi, kullanıcı açma-kapama, güvenlik politikaları ve e-posta altyapısı. Çalışan ayrıldığında hesabın kapanması süreçle güvence altında.",
  },
  {
    title: "5651 loglama ve uyum",
    text: "Yasal loglama yükümlülüğü, kayıt saklama ve denetimde istenen kanıtların hazır tutulması. Denetim geldiğinde ekran görüntüsü değil, gerçek kayıt sunulur.",
  },
];

const steps = [
  {
    title: "Mevcut durumu çıkarıyoruz",
    text: "Kaç kullanıcı, kaç sunucu, hangi cihazlar, hangi lisanslar — envanteri ve açık riskleri birlikte görüyoruz. Bu görüşme ücretsiz.",
  },
  {
    title: "Kapsamı ve fiyatı netleştiriyoruz",
    text: "Hangi işler aylık bakıma dahil, hangileri proje bazlı — yazılı olarak veriyoruz. Sonradan çıkan kalem olmuyor.",
  },
  {
    title: "Devri yapıp yönetime geçiyoruz",
    text: "Şifreler, lisanslar ve dokümantasyon teslim alınır, izleme kurulur. İlk aydan itibaren talepleriniz kayıt üzerinden ilerler.",
  },
];

// Bu dizi hem asagidaki gorunur "Sik sorulanlar" bolumunu hem de FAQPage
// isaretlemesini besler; ikisi her zaman ayni icerigi tasir.
const faqs = [
  {
    q: "İstanbul'da kurumsal IT destek firması arıyoruz, hangi bölgelere yerinde geliyorsunuz?",
    a: "İstanbul'un hem Anadolu hem Avrupa yakasına yerinde destek veriyoruz. Merkez ofisimiz Maltepe Zümrütevler'de, Avrupa yakasındaki ofisimiz Beylikdüzü'nde, Trakya bölgesindeki ofisimiz ise Malkara'da. Bu yapı sayesinde yaka fark etmeksizin yerinde müdahale planlayabiliyoruz; İstanbul dışında uzaktan destek Türkiye genelinde geçerli.",
  },
  {
    q: "Sunucu bakım anlaşması nasıl yapılır?",
    a: "Ücretsiz envanter çıkarmayla başlıyoruz; kullanıcı ve cihaz sayısına göre aylık sabit ücretli bir sözleşme hazırlıyoruz. Sözleşme fiziksel ve sanal sunucuların kurulumunu, güncellemesini, performans izlemesini ve kapasite planlamasını; VMware ile Hyper-V yönetimini ve periyodik kontrolleri kapsar. Hangi işin bakıma dahil, hangisinin proje bazlı olduğu yazılı olarak belirtilir.",
  },
  {
    q: "Kendi BT personelimiz var, yine de çalışabilir miyiz?",
    a: "Evet. Birçok müşterimizde iç ekip günlük işleri yürütür, biz sunucu, ağ ve güvenlik tarafında uzman desteği veririz. Kapsamı iç ekibinizin yükünü azaltacak şekilde kurguluyoruz.",
  },
  {
    q: "Sadece sorun çıkınca mı geliyorsunuz?",
    a: "Hayır. Bakım anlaşması periyodik kontrol, güncelleme ve izleme içerir; amaç sorunun oluşmadan görülmesi. Acil durumlarda 7/24 ulaşabilirsiniz.",
  },
  {
    q: "İstanbul dışına hizmet veriyor musunuz?",
    a: "Uzaktan destek Türkiye genelinde veriliyor. Yerinde destek için İstanbul'da Maltepe ve Beylikdüzü, Trakya bölgesinde Malkara ofislerimiz var.",
  },
  {
    q: "Fiyatlandırma nasıl işliyor?",
    a: "Kullanıcı ve cihaz sayısına göre aylık sabit ücret. Görüşmede envanteri çıkardıktan sonra yazılı teklif veriyoruz; teklifi görmeden bir taahhüt altına girmiyorsunuz.",
  },
];

export default function KurumsalItDestekPage() {
  return (
    <main>
      {/* Sayfadaki gorunur SSS bolumuyle birebir ayni icerik */}
      <FAQSchema items={faqs} />
      <Header />

      {/* Hero: arama niyetini karsilayan baslik + formu ayni ekranda tut */}
      <section className="relative overflow-hidden bg-[var(--bg)] pt-32">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,106,61,0.16),transparent_28%),radial-gradient(circle_at_85%_18%,rgba(255,211,92,0.08),transparent_24%)]" />

        <div className="relative mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-[1fr_0.95fr] lg:items-start">
            <div>
              <p className="section-eyebrow">Kurumsal IT destek · İstanbul</p>
              <h1 className="font-display mt-4 text-4xl font-black leading-[1.05] tracking-[-0.04em] text-white md:text-5xl">
                Şirketinizin BT'sini bize devredin, işinize dönün.
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-8 text-[var(--soft)]">
                Kullanıcı destekten sunucuya, ağdan yedeklemeye kadar tüm bilişim altyapınızı tek sözleşmeyle
                yönetiyoruz. 2008'den beri 500'den fazla kurumsal müşteriye hizmet veriyoruz. Maltepe'deki
                merkez ofisimiz ve Beylikdüzü ofisimiz sayesinde İstanbul'un hem Anadolu hem Avrupa yakasına
                yerinde destek veriyor, Türkiye genelinde uzaktan çalışıyoruz.
              </p>

              <div className="mt-8 space-y-3">
                {heroBenefits.map((benefit) => (
                  <div key={benefit} className="flex items-start gap-3 rounded-2xl bg-black/20 p-4">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-[var(--accent)]" />
                    <p className="text-sm leading-7 text-[var(--soft)]">{benefit}</p>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
                <a
                  href="tel:+902165725040"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--accent)] px-7 py-4 text-sm font-bold text-black transition hover:translate-y-[-1px]"
                >
                  <Phone className="h-4 w-4" />
                  0216 572 50 40
                </a>
                <span className="text-sm text-[var(--muted)]">
                  Hafta içi 09:00–18:00 · acil durumlarda 7/24
                </span>
              </div>

              <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4">
                {proof.map((item) => (
                  <div key={item.label} className="rounded-[24px] border border-white/10 bg-white/[0.03] p-5">
                    <item.icon className="h-5 w-5 text-[var(--accent)]" />
                    <div className="font-display mt-3 text-2xl font-black text-white">{item.value}</div>
                    <div className="mt-1 text-xs leading-5 text-[var(--muted)]">{item.label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div
              id="teklif"
              className="rounded-[36px] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.08),rgba(255,255,255,0.03))] p-6 shadow-[0_30px_80px_rgba(0,0,0,0.35)] backdrop-blur sm:p-8"
            >
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-[var(--accent)]">Ücretsiz ön görüşme</p>
              <h2 className="font-display mt-3 text-2xl font-black tracking-[-0.02em] text-white">
                Altyapınızı konuşalım, yazılı teklif çıkaralım.
              </h2>
              <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                Formu bırakın, aynı gün içinde arayıp ihtiyacınızı dinleyelim. Görüşme ve envanter çıkarma ücretsiz,
                herhangi bir taahhüt gerektirmiyor.
              </p>

              <div className="mt-6">
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Kapsam: reklamda vadedilenin karsiligi */}
      <section className="bg-[var(--bg)] pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="section-eyebrow">Bakım anlaşmasına dahil</p>
            <h2 className="font-display mt-4 text-3xl font-black tracking-[-0.04em] text-white md:text-4xl">
              Aylık sözleşme neyi kapsıyor?
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {scope.map((item) => (
              <article
                key={item.title}
                className="rounded-[30px] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.07),rgba(255,255,255,0.02))] p-6"
              >
                <h3 className="text-xl font-bold text-white">{item.title}</h3>
                <p className="mt-4 text-sm leading-7 text-[var(--muted)]">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Nasil basliyoruz */}
      <section className="bg-[var(--bg)] pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-[36px] border border-white/10 bg-white/[0.03] p-6 lg:p-10">
            <div className="max-w-3xl">
              <p className="section-eyebrow">Nasıl başlıyoruz</p>
              <h2 className="font-display mt-4 text-3xl font-black tracking-[-0.04em] text-white md:text-4xl">
                Üç adımda devir, ilk aydan itibaren düzen.
              </h2>
            </div>

            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {steps.map((item, index) => (
                <article key={item.title} className="rounded-[28px] border border-white/10 bg-black/20 p-6">
                  <p className="font-display text-4xl font-black text-[var(--accent)]">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-4 text-lg font-bold text-white">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-[var(--soft)]">{item.text}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Sik sorulanlar: karar oncesi itirazlari karsila */}
      <section className="bg-[var(--bg)] pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="section-eyebrow">Sık sorulanlar</p>
            <h2 className="font-display mt-4 text-3xl font-black tracking-[-0.04em] text-white md:text-4xl">
              Aramadan önce merak edilenler
            </h2>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {faqs.map((item) => (
              <article key={item.q} className="rounded-[28px] border border-white/10 bg-white/[0.03] p-6">
                <h3 className="text-lg font-bold text-white">{item.q}</h3>
                <p className="mt-3 text-sm leading-7 text-[var(--muted)]">{item.a}</p>
              </article>
            ))}
          </div>

          <div className="mt-12 overflow-hidden rounded-[40px] border border-white/10 bg-[linear-gradient(135deg,#ff6a3d_0%,#ff9b54_55%,#ffd35c_100%)] px-6 py-12 text-black sm:px-10 lg:px-14">
            <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
              <div>
                <p className="text-sm font-bold uppercase tracking-[0.24em] text-black/60">Bir sonraki adım</p>
                <h2 className="font-display mt-4 max-w-3xl text-3xl font-black leading-tight tracking-[-0.04em] sm:text-4xl">
                  Önce dinleyelim, sonra teklif verelim.
                </h2>
                <p className="mt-4 max-w-2xl text-base leading-8 text-black/75">
                  Envanterinizi çıkarmak ve açık riskleri göstermek için ücret talep etmiyoruz.
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
                <a
                  href="#teklif"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-black px-7 py-4 text-sm font-bold text-white transition hover:translate-y-[-1px]"
                >
                  Formu Doldur
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="tel:+902165725040"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-black/20 bg-white/70 px-7 py-4 text-sm font-bold text-black transition hover:bg-white"
                >
                  <Phone className="h-4 w-4" />
                  0216 572 50 40
                </a>
              </div>
            </div>
          </div>

          <div className="mt-10 flex items-center justify-center gap-3 text-sm text-[var(--muted)]">
            <ShieldCheck className="h-4 w-4 text-[var(--accent)]" />
            Microsoft · Fortinet · VMware · Veeam · Huawei yetkili çözüm ortağı
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
