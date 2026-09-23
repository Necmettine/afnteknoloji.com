import { Globe, Layers3, MousePointerClick, Smartphone } from "lucide-react";
import ServiceLanding from "@/components/ServiceLanding";

export const metadata = {
  title: "Kurumsal Web Tasarım | Web Sitesi Tasarım Hizmeti — AFN Medya İstanbul",
  description:
    "Markanizi profesyonel gosteren, hizli ve guven veren kurumsal web sitesi tasarim hizmeti. Maltepe / İstanbul merkezli; Anadolu Yakası ve Avrupa Yakası'nda yüz yüze görüşme, Türkiye geneline çevrim içi proje yönetimi.",
  alternates: {
    canonical: "https://medya.afnteknoloji.com/hizmetlerimiz/web-tasarim/",
  },
};

export default function WebTasarimPage() {
  return (
    <ServiceLanding
      eyebrow="Web Tasarim"
      title="Markanizi dijitalde guclu gosteren kurumsal web siteleri tasarliyoruz."
      description="Bir web sitesi sadece gorunen bir sayfa degil, markanizin dijital vitrini ve ilk guven noktasi olmalidir. AFN Medya olarak hem estetik hem de kurumsal olarak guven veren, hizli acilan ve mobilde sorunsuz calisan web siteleri tasarliyoruz. Maltepe / İstanbul merkezli çalışıyor; Anadolu Yakası ve Avrupa Yakası'ndaki firmalarla projeyi yüz yüze konuşuyor, Türkiye genelindeki markalarla çevrim içi ilerliyoruz."
      heroNote="Sadece guzel gorunen degil, is yapan ve guven veren bir web deneyimi kuruyoruz."
      icon={Globe}
      benefits={[
        "Markanizin sektorune ve hedef kitlesine uygun ozel tasarim dili olustururuz.",
        "Mobil uyum, hiz ve kullanici deneyimini en bastan dogru kurariz.",
        "Sitenin sadece acilmasini degil, teklif ve iletisim uretmesini hedefleriz.",
      ]}
      sections={[
        {
          title: "Kurumsal gorunum",
          text: "Sitenizi ziyaret eden kisi ilk saniyelerde markanizin ne kadar guven verdigine karar verir. Bu nedenle renk, duzen, tipografi ve icerik akisini markaya uygun bir ciddiyetle kurguluyoruz. İstanbul'daki firmalar için sayfalarda konum, iletişim ve hizmet bölgesi bilgisini de net biçimde konumlandırıyoruz.",
        },
        {
          title: "Kullanimi kolay yapi",
          text: "Karisik menuler ve daginik sayfalar yerine ziyaretcinin aradigi bilgiye hizli ulasacagi net ve sade bir deneyim tasarliyoruz.",
        },
        {
          title: "Donusum odakli alanlar",
          text: "Formlar, teklif alanlari, iletisim butonlari ve referans bloklari ile siteyi sadece tanitim degil, musteri kazanma araci haline getiriyoruz.",
        },
      ]}
      process={[
        "Markanizi, hedef kitlenizi ve is ihtiyacinizi dinliyoruz.",
        "Sayfa yapisini ve tasarim yonunu netlestiriyoruz.",
        "Tasarimi gelistirip mobil ve masaustu uyumunu kuruyoruz.",
        "Yayina almadan once son kontrolleri ve duzenlemeleri tamamliyoruz.",
      ]}
      faq={[
        {
          question: "Kurumsal web tasarım hizmeti neleri kapsar?",
          answer:
            "Kapsam yalnızca görsel tasarım değildir: marka diline uygun tasarım yönü, sayfa mimarisi ve menü kurgusu, metin-görsel yerleşimi, mobil ve masaüstü uyumu, hız optimizasyonu, iletişim ve teklif formlarının kurulması ile yayın öncesi son kontroller dahildir. Arama motorlarının sayfayı doğru okuyabilmesi için başlık yapısı, adres düzeni ve yapılandırılmış veri işaretlemesi de baştan planlanır.",
        },
        {
          question: "Site mobil uyumlu ve hızlı olacak mı?",
          answer:
            "Evet, tasarımı mobil öncelikli kuruyoruz. Sayfalar telefon, tablet ve masaüstünde ayrı ayrı test edilir; görseller boyutlandırılır, gereksiz betikler ayıklanır ve ilk açılış süresi ölçülür. Ziyaretçilerin büyük bölümü siteye telefondan girdiği için mobil hız, tasarımın sonradan eklenen bir ayarı değil başlangıç şartıdır.",
        },
        {
          question: "İçerikleri yayından sonra kendimiz güncelleyebilir miyiz?",
          answer:
            "İhtiyaca göre kurguluyoruz. Sık değişen bölümler (blog, duyuru, referans, hizmet metni) için yönetim paneli üzerinden kendi ekibinizin güncelleyebileceği bir yapı kurulabilir. Nadiren değişen kurumsal sayfalarda ise güncellemeyi talebiniz üzerine biz yapıyoruz. Hangi alanın panele bağlanacağını, kullanım sıklığına ve maliyete göre proje başında birlikte belirliyoruz.",
        },
        {
          question: "E-ticaret veya açılış sayfası tasarımı da yapıyor musunuz?",
          answer:
            "Evet. Kurumsal web sitesinin yanında e-ticaret ve kampanyaya özel açılış sayfası (landing page) tasarımı da yapıyoruz. E-ticaret tarafında ürün yapısı, sepet ve ödeme akışı ile stok-sipariş yönetiminin işletmenin mevcut sistemiyle nasıl konuşacağı baştan planlanır; açılış sayfalarında ise tek bir hedefe (form, arama, teklif) odaklanan sade bir kurgu tercih edilir.",
        },
        {
          question: "İstanbul dışındaki firmalarla da çalışıyor musunuz?",
          answer:
            "Evet. Ofisimiz Maltepe / İstanbul'da; Anadolu Yakası ve Avrupa Yakası'ndaki firmalarla başlangıç ve sunum görüşmelerini yerinde yapabiliyoruz. Tasarım onayı, içerik toplantıları ve yayın sonrası değerlendirme çevrim içi yürütülebildiği için Türkiye'nin her yerinden proje alıyoruz. İletişim: +90 216 572 50 40 · info@afnteknoloji.com",
        },
      ]}
    />
  );
}
