import Header from "@/components/Header";
import Footer from "@/components/Footer";

const sections = [
  {
    title: "1. Veri Sorumlusu",
    content:
      "Bu Gizlilik Politikası, AFN Teknoloji Bilişim Hizmetleri A.Ş. tarafından hazırlanmıştır. Şirketimiz Maltepe, Beylikdüzü ve Malkara (Tekirdağ) adreslerinde faaliyet göstermektedir.",
  },
  {
    title: "2. Toplanan Veriler",
    content:
      "Web sitemizi ziyaret ettiğinizde veya formlarımızı kullandığınızda aşağıdaki veriler işlenebilir:\n\n• Ad, soyad ve unvan bilgileri\n• E-posta adresi ve telefon numarası\n• Şirket adı ve pozisyon bilgileri\n• İletişim ve destek formları aracılığıyla iletilen mesajlar\n• IP adresi, cihaz ve tarayıcı bilgileri\n• Çerez tercihleri ve temel kullanım verileri",
  },
  {
    title: "3. Verilerin İşlenme Amaçları",
    content:
      "Kişisel verileriniz aşağıdaki amaçlarla işlenebilir:\n\n• Talep ettiğiniz hizmetlerin sunulması\n• Teknik destek ve müşteri hizmetleri\n• Teklif hazırlama ve satış süreçleri\n• Yasal yükümlülüklerin yerine getirilmesi\n• Hizmet kalitesinin iyileştirilmesi\n• Güvenlik ve kötüye kullanımın önlenmesi",
  },
  {
    title: "4. Verilerin Saklanması ve Güvenliği",
    content:
      "Kişisel verileriniz ilgili mevzuat çerçevesinde gerekli süre boyunca güvenli şekilde saklanır. Verilerin korunması için erişim kontrolü, sınırlı yetkilendirme ve düzenli güvenlik önlemleri uygulanır.",
  },
  {
    title: "5. Üçüncü Taraflarla Paylaşım",
    content:
      "Kişisel verileriniz; yasal yükümlülükler, form taleplerinin operasyonel yönetimi ve açık rızanızla izin verdiğiniz ölçümleme araçları dışında üçüncü taraflarla paylaşılmaz. Zorunlu durumlarda yetkili kurum ve kuruluşlarla paylaşım yapılabilir.",
  },
  {
    title: "6. Çerez Politikası",
    content:
      "Web sitemizde çerez tercihlerinizi yönetebilmeniz için bir onay mekanizması bulunur. Ölçümleme ve etiket yönetimi amaçlı araçlar yalnızca onay vermeniz halinde devreye alınır. Tarayıcı ayarlarınızdan çerezleri silebilir veya engelleyebilirsiniz.",
  },
  {
    title: "7. KVKK Kapsamındaki Haklarınız",
    content:
      "6698 sayılı Kişisel Verilerin Korunması Kanunu kapsamında; verilerinizin işlenip işlenmediğini öğrenme, bilgi talep etme, düzeltme isteme, silme veya yok edilmesini talep etme ve ilgili diğer haklarınızı kullanabilirsiniz.",
  },
  {
    title: "8. İletişim",
    content:
      "Gizlilik politikamız hakkında sorularınız veya KVKK kapsamındaki talepleriniz için:\n\nE-posta: info@afnteknoloji.com\nTelefon (Sabit): +90 216 572 50 40\nAdres: Zümrütevler Mah. Hanımeli Cad. Tuna İş Merkezi No:13 K:3 D:6, Maltepe / İstanbul 34852",
  },
  {
    title: "9. Gizlilik Taahhüdümüz",
    content:
      "AFN Teknoloji olarak; web sitemiz ve online ödeme kanallarımız üzerinden bizimle paylaştığınız tüm kişisel ve ticari bilgilerin gizliliğini korumayı taahhüt ederiz. Bilgileriniz yalnızca talep ettiğiniz hizmetin yerine getirilmesi amacıyla kullanılır; pazarlama amaçlı olarak açık rızanız olmadan işlenmez, üçüncü kişilerle paylaşılmaz ve satılmaz. Çalışanlarımız bilgi gizliliği konusunda yazılı taahhüt altındadır.",
  },
  {
    title: "10. Ödeme Güvenliği (SSL ve 3D Secure)",
    content:
      "Web sitemiz, yetkili sertifika kuruluşu tarafından imzalanmış geçerli bir SSL sertifikası ile korunmaktadır; tüm sayfalar 256-bit SSL şifreli bağlantı (HTTPS) üzerinden sunulur.\n\nKartlı ödemeler sitemizde değil, Akbank'ın 3D Secure korumalı güvenli ödeme sayfasında gerçekleştirilir. Ödeme sırasında bankanız tarafından cep telefonunuza gönderilen doğrulama kodu ile işlem onaylanır. Kredi kartı numaranız, son kullanma tarihiniz ve güvenlik kodunuz hiçbir aşamada sistemlerimize girmez ve tarafımızca saklanmaz.",
  },
  {
    title: "11. Politika Güncellemeleri",
    content:
      "Bu Gizlilik Politikası zaman zaman güncellenebilir. Önemli değişiklikler web sitemizde duyurulur. Son güncelleme tarihi: Ağustos 2026.",
  },
];

export default function GizlilikPolitikasiPage() {
  return (
    <main className="min-h-screen bg-[#0A0E1A]">
      <Header />

      <section className="px-4 pt-32 pb-20">
        <div className="mx-auto max-w-4xl">
          <h1 className="mb-4 text-4xl font-black text-white">Gizlilik Politikası</h1>
          <p className="mb-12 text-gray-400">Son güncelleme: Ağustos 2026</p>

          <div className="prose prose-invert max-w-none space-y-8">
            {sections.map((section) => (
              <div key={section.title} className="rounded-2xl border border-white/8 bg-white/3 p-6">
                <h2 className="mb-3 text-xl font-bold text-white">{section.title}</h2>
                <p className="whitespace-pre-line text-sm leading-relaxed text-gray-400">{section.content}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
