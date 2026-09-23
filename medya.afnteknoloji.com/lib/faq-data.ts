// SSS içeriği — hem ana sayfadaki görünen SSS bölümü hem de FAQPage JSON-LD
// bu diziden beslenir; iki tarafta da içerik birebir aynı kalmalıdır.
export interface FaqItem {
  question: string;
  answer: string;
}

export const faqItems: FaqItem[] = [
  {
    question: "İstanbul'da kurumsal web tasarım firması nasıl seçilir?",
    answer:
      "Kurumsal web tasarım firmasını seçerken dört şeye bakın: sadece görsel mi yapıyor yoksa sayfa kurgusunu, içerik akışını ve teklif toplama mantığını da tasarlıyor mu; site teslim edildikten sonra teknik olarak kime bağlı kalıyorsunuz; mobil hız ve arama motoru uyumu baştan planlanıyor mu; yayın sonrası güncelleme ve destek nasıl yürüyor. AFN Medya, Maltepe/İstanbul merkezli çalışır; tasarım, yazılım ve sosyal medya tarafını tek elde topladığı için site yayına alındıktan sonra sorumluluk dağılmaz. Görüşmeyi İstanbul'un Anadolu ve Avrupa Yakası'nda yüz yüze ya da çevrim içi yapabiliriz.",
  },
  {
    question: "Dijital medya ajansı hangi hizmetleri verir?",
    answer:
      "AFN Medya'nın odağı üç ana koldadır: kurumsal web sitesi tasarımı, işletmenin iş akışına göre özel yazılım geliştirme ve sosyal medya yönetimi. Web tarafında marka diline uygun tasarım, sayfa mimarisi, mobil uyum ve iletişim/teklif akışı kurulur. Yazılım tarafında yönetim panelleri, iş akışı otomasyonları ve entegrasyonlar geliştirilir. Sosyal medya tarafında marka tonu, içerik planı, görsel akış, reklam desteği ve raporlama yürütülür. Bu üç kolu ayrı işler gibi değil, aynı marka etkisini besleyen tek bir sistem olarak planlarız.",
  },
  {
    question: "Kurumsal web sitesi maliyeti neye göre belirlenir?",
    answer:
      "Hazır bir liste fiyatı yayımlamıyoruz, çünkü maliyet sayfa sayısına, tasarımın sıfırdan mı kurulacağına, çok dilli yapı gerekip gerekmediğine, form/teklif akışının karmaşıklığına, e-ticaret veya panel gibi yazılım bileşeni olup olmadığına ve içerik-görsel üretiminin bize mi ait olacağına göre değişir. Tek sayfalık bir tanıtım sitesi ile yönetim paneli bağlı kurumsal bir site aynı iş değildir. Bu yüzden önce ihtiyacı dinleyip kapsamı madde madde netleştiriyor, hangi kalemin dahil hangisinin ek olduğu yazılı görünen bir teklif hazırlıyoruz.",
  },
  {
    question: "Web sitesi ne kadar sürede teslim edilir?",
    answer:
      "Süre, kapsamın netleşme hızına ve içeriğin hazır olup olmamasına bağlıdır. Süreci dört adımda yürütüyoruz: markayı, hedef kitleyi ve iş ihtiyacını dinleme; sayfa yapısı ile tasarım yönünün netleştirilmesi; tasarımın geliştirilip mobil ve masaüstü uyumunun kurulması; yayın öncesi son kontroller. Kapsam onaylandığında her adım için tarihli bir takvim veriyoruz, böylece hangi haftada neyin teslim edileceği baştan bellidir. En çok gecikme yaratan konu metin ve görsel içeriğin geç gelmesidir; bu yüzden içerik listesini ilk hafta çıkarıyoruz.",
  },
  {
    question: "Mevcut web sitemizi yenileyebilir misiniz?",
    answer:
      "Evet. Çalışan bir siteniz varsa önce mevcut sayfaları, adresleri ve arama motorundaki karşılıklarını çıkarıyoruz. Yenileme sırasında eski adreslerin yeni sayfalara yönlendirilmesini planlıyoruz ki mevcut ziyaretçi ve arama trafiği kaybolmasın. Tasarım ve altyapı yenilenirken kurumsal içerik, referans ve iletişim bilgileri korunur; gerekiyorsa yeniden düzenlenir. WordPress gibi eski bir altyapıdan Next.js tabanlı modern bir yapıya geçiş de bu kapsamda yapılabilir.",
  },
  {
    question: "Özel yazılım mı, hazır sistem mi tercih edilmeli?",
    answer:
      "Standart bir ihtiyacı karşılayan, iş akışınızı zorlamayan bir hazır ürün varsa onu kullanmak en hızlı yoldur. Ancak süreç hazır sisteme sığmıyor, her ay elle yapılan tekrarlı işler birikiyor veya veriyi farklı sistemler arasında taşımak zorunda kalıyorsanız özel yazılım daha doğrudur. Biz kararı önce iş akışını çıkararak veriyoruz: hangi adım kim tarafından yapılıyor, nerede veri kaybı oluyor, hangi adım otomatikleşirse gerçekten zaman kazanılıyor. Sonucunda yalnızca gerekli olan modülleri kapsayan, büyümeye açık bir yapı öneriyoruz.",
  },
  {
    question: "Sosyal medya yönetimi neleri kapsar?",
    answer:
      "Sosyal medya yönetiminde önce marka tonunu ve hedef kitleyi netleştiriyoruz; ardından aylık içerik planı, görsel ve metin üretimi, paylaşım takvimi, hesap yönetimi ve reklam desteği yürüyor. Dönem sonunda erişim, etkileşim ve dönüşüm tarafındaki sonuçları sade bir raporla paylaşıyoruz. Amaç yalnızca paylaşım sayısını artırmak değil; markanın sosyal taraftaki görünümünü web sitesindeki dille aynı çizgiye getirmek, böylece gelen ziyaretçide bütünlüklü ve güven veren bir izlenim bırakmaktır.",
  },
  {
    question: "Anadolu Yakası ve Avrupa Yakası'nda yüz yüze görüşüyor musunuz?",
    answer:
      "Evet. Ofisimiz Maltepe'de olduğu için Kartal, Ataşehir, Ümraniye, Kadıköy, Pendik gibi Anadolu Yakası lokasyonlarına ulaşımımız kısadır; Avrupa Yakası'ndaki firmalarla da proje başlangıcı ve sunum görüşmelerini yerinde yapıyoruz. Tasarım onayı, içerik toplantıları ve yayın sonrası değerlendirmeler çevrim içi de yürütülebildiği için Türkiye'nin her yerinden proje alabiliyoruz. Görüşme talebi için +90 216 572 50 40 numarasından ya da info@afnteknoloji.com adresinden bize ulaşabilirsiniz.",
  },
];
