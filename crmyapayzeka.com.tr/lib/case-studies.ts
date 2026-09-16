// Vaka çalışmaları — ana sayfadaki özet kartlar, /vaka-calismalari/ detay
// bölümleri ve Article JSON-LD aynı kaynaktan beslenir.
export interface CaseStudy {
  /** Sayfa içi bağlantı hedefi */
  slug: string;
  title: string;
  /** Sayfa içi gezinme bağlantılarında kullanılan kısa ad */
  short: string;
  /** Kart üstünde görünen kısa etiket */
  tag: string;
  /** Ana sayfadaki özet kart metni */
  summary: string;
  /** Detay sayfasındaki giriş paragrafı */
  intro: string;
  /** Detay sayfasındaki maddeler */
  highlights: string[];
  /** Sonuç vurgusu */
  outcome: string;
  /** Varsa dış bağlantı */
  externalUrl?: string;
  externalLabel?: string;
}

export const caseStudies: CaseStudy[] = [
  {
    slug: "afncrm",
    short: "AfnCrm",
    title: "AfnCrm — Wolvox ERP üzerine kurulan kurumsal CRM",
    tag: "Kendi ürünümüz · Wolvox ERP · GPT-4o",
    summary:
      "Akınsoft Wolvox ERP verisiyle çalışan, 25'ten fazla modülden oluşan kurumsal CRM. El yazısı servis formlarını yapay zekayla okur, döviz kurunu ERP'ye kendi yazar, teklif ve tahsilat takibini otomatikleştirir.",
    intro:
      "AfnCrm, AFN Teknoloji'nin kendi geliştirdiği ve her gün kendi operasyonunda kullandığı kurumsal CRM uygulamasıdır. Ayrı bir veri adası kurmak yerine doğrudan Akınsoft Wolvox ERP verisi üzerinde çalışır; cari, stok ve döviz tabloları kaynak kabul edilir, CRM bu verinin üzerine satış, teklif, saha ve finans süreçlerini ekler. .NET tabanlı uygulama bugün müşteri yönetimi, teklif hazırlama ve e-onay, servis/ziyaret takibi, iş takibi, fatura eşleştirme, tahsilat hatırlatma, izin yönetimi, periyodik hizmet, haftalık plan ve raporlama modüllerini tek çatı altında toplar. Yapay zeka bu akışların içine gömülüdür: ayrı bir 'AI özelliği' değil, günlük işin parçasıdır.",
    highlights: [
      "El yazısı servis formunu yapay zeka okuyor: Teknisyenin sahada doldurduğu ziyaret/iş takip formunun fotoğrafı sisteme yüklendiğinde GPT-4o görüntüyü okur; ziyaret tarihi, giriş–çıkış saatleri ve yapılan iş açıklaması otomatik çıkarılıp kayda işlenir. Model 'emin olmadığın alanı boş bırak' talimatıyla çalışır — uydurma veri üretmez, okunamayan alan boş kalır ve insana sorulur. Soluk, sararmış veya el yazısı formlar da desteklenir (JPG, PNG, WEBP).",
      "Yapay zeka destekli kurumsal e-posta üretimi: Blog içeriklerinden veya satışçının yazdığı kısa yönlendirmeden, kurumsal şablona uygun tanıtım e-postası (başlık, giriş, problem tanımı, üç özellik bloğu, kapanış, CTA) JSON olarak üretilir. Alıcı ile gönderen ayrımı prompt düzeyinde korunur; her çıktı gönderilmeden önce insan onayından geçer.",
      "Cari yaşlandırma raporu: FIFO vade mahsubu ile hesaplanan bakiye analizi, ERP'nin kendi raporuyla birebir tutar. Hangi faturanın hangi tahsilatla kapandığı satır satır izlenebilir; TL ve döviz hesaplar ayrı ayrı doğru hesaplanır.",
      "Otomatik döviz kuru senkronizasyonu: Ziraat Bankası efektif satış kurları (USD ve EUR) gün içinde beş ayrı saatte çekilip doğrudan ERP'nin döviz kartı ve hareket tablolarına yazılır. Muhasebenin elle kur girmesine gerek kalmaz; gerekirse ekrandaki butonla anlık senkronizasyon da yapılabilir.",
      "Teklif hattı ve elektronik onay: Talep Outlook'tan, lisans yenileme uyarısından veya elle açılır; satışçıya atanır, hazırlanan teklif müşteriye gönderilir ve müşterinin onay/ret yanıtı sisteme geri işlenir. Yanıt değişirse ilgililere bildirim gider. Teklif PDF'leri SharePoint'te klasörlenir, tutar bilgisi PDF'ten otomatik okunur.",
      "Lisans ve tahsilat hatırlatmaları: Süresi 30 güne inen lisans için sistem kendiliğinden teklif talebi açar. Vadesi geçen bakiyeler için TL ve USD eşik değerine göre hatırlatma e-postaları planlanır; aynı gün mükerrer gönderimi kalıcı kilit engeller.",
      "Ulaşılamayan alıcı taraması: Gönderilen toplu e-postaların dönüş kutuları taranır, ulaşılamayan adresler metinden ayıklanıp listeden düşülür — böylece kampanya listesi kendi kendini temizler.",
      "Merkezi yetkilendirme ve güvenlik: Modül/sayfa bazlı izin katalogu üzerinden dinamik yetki politikaları üretilir; rol varsayılanının üzerine kişiye özel izin tanımlanır. Çok adımlı doğrulama (TOTP) desteklenir.",
      "Elektronik taahhütname kapısı: Kurumsal belgeler çalışanlara elektronik olarak onaylatılır; inceleme süresi dolduğunda uygulama erişimi kilitlenir. Onay kimin, ne zaman verdiğiyle birlikte kayıt altındadır.",
      "Microsoft 365 entegrasyonu: Outlook üzerinden gelen talepler CRM'e düşer, dosyalar Graph API ile SharePoint/OneDrive'a yazılır; teklif, servis formu ve görev ekleri kurumsal depolamada düzenli klasörlenir.",
    ],
    outcome:
      "Muhasebenin her gün elle yaptığı kur girişi ve bakiye kontrolü otomatikleşti; sahadan gelen el yazısı formlar fotoğrafla birlikte dijital kayda dönüştü; satış, finans ve teknik ekip aynı doğrulanabilir veriye bakar hale geldi.",
  },
  {
    slug: "netsis-siparis-recete-portali",
    short: "Üretici Operasyon Platformu",
    title:
      "Üretici firmalar için Netsis entegre operasyon platformu — stok, üretim, sipariş, konteyner ve nakit takibi",
    tag: "Müşteri projesi · Netsis ERP · Canlı",
    summary:
      "Aydınlatma sektöründe üretim yapan bir firma için Netsis veritabanı üzerinde canlı çalışan operasyon platformu: stok ve net ihtiyaç, iş emirleri, açık sipariş ve termin, konteyner takibi, tahsilat ve nakit takvimi. Yöneticinin iş zekâsı raporları tek tek bu platforma taşınıyor.",
    intro:
      "Üretim yapan firmalarda sipariş, stok, üretim ve finans verisi ERP'de durur ama günlük karar ekranları çoğunlukla e-posta, Excel dosyaları ve ayrı bir iş zekâsı aracı arasında dağılır. Bu projede Netsis ERP veritabanına doğrudan bağlanan bir operasyon platformu kurduk ve canlıya aldık. Veri kopyalanmaz, gece aktarımı beklenmez: her ekran ERP'nin o anki durumunu gösterir. AfnCrm'de yıllardır çalıştırdığımız yapı taşları — ERP üzerinde canlı çalışma, rol bazlı yetkilendirme, otomatik e-posta, SharePoint dosya düzeni ve denetim izi — Netsis tarafına uyarlandı. Platformun temel ilkesi 'tek kapı': ERP dışında tutulan veriler için Excel veya ortak klasör okunmaz, veri platformdaki giriş ekranından girilir. Aşağıda canlıda çalışan modüller ve sıradaki başlıklar birlikte yer alıyor.",
    highlights: [
      "Konteyner ve ithalat sevkiyat takibi (canlı): Dış ticaret ekibi yoldaki konteynerleri, tahmini varış tarihlerini ve ilgili sipariş/evrak bilgisini tek ekrandan izler. E-posta zincirlerinde kaybolan sevkiyat bilgisi talebin üzerinde toplanır.",
      "Stok ve net ihtiyaç hesabı (canlı): Depo bakiyesi, açık siparişler ve reçete kırılımı birlikte değerlendirilir; hangi mamulden kaç adet üretilebileceği ve hangi bileşenin eksik kaldığı hesaplanır.",
      "İş emirleri ve açık sipariş takibi (canlı): Planlanan, üretilen ve kalan miktarlar iş emri bazında; bekleyen siparişler termin tarihiyle birlikte görünür.",
      "Tahsilat ve nakit takvimi (canlı): Girecek ve çıkacak nakit gün, hafta ve ay kırılımında izlenir. Çek ve senetlerde paranın vadede değil ertesi iş günü hesaba geçtiği kuralı hesaba katılır; ekranlar yöneticinin mevcut iş zekâsı raporuyla satır satır karşılaştırılıp birebir tutturuldu.",
      "Satış analizi ve cari vade (canlı): Satış kanalı, ürün grubu ve cari bazında analiz; cari bakiyeler vade bilgisiyle birlikte izlenir.",
      "İş zekâsı raporlarının taşınması: Yöneticinin kullandığı 26 ekranlık rapor seti tek tek incelendi, her ekranın platformdaki karşılığı çıkarıldı. Raporların arkasındaki hazır veritabanı görünümleri devralındığı için taşıma sıfırdan sorgu yazmak değil, mevcut mantığı canlı veriye bağlamak.",
      "Sıradaki raporlar: Banka pozisyonu (kredi limit, kullanım, teminat, finansman gideri), cari adat hesabı ve tedarikçi bakiyeleri, plasiyer hedef–gerçekleşme ve prim şartları, reçete + kur + işçilik girdisiyle mamul maliyet simülasyonu, çok yıllı ve USD bazlı ciro trendi.",
      "Tek talep formu: Dış ticaret veya satın alma; bitmiş ürün, hammadde ve yarı mamul talebini aynı formdan açar. Ürün kodu, adet, hedef termin ve serbest metinli teknik açıklama tek yerde toplanır.",
      "ERP ürün kartı doğrulama: Talep edilen kalemin Netsis'te tanımlı olup olmadığı anında sorgulanır. Tanımlı değilse süreç ürün kartı açma talebine dallanır; mükerrer kart açılmasının ve kod standardının bozulmasının önüne geçilir.",
      "Güncel stokla eşleştirme: Kalem, ERP'deki güncel stok bakiyesiyle eşleştirilir; talep sahibi stok görünümü üzerinden seçim yapar. Stok yeterliyse rezerve edilir, yetersiz kalan miktar tedarik talebine dönüşür.",
      "Üretici kodu ↔ ERP stok kodu eşleştirme: Üreticinin kendi ürün kodları ve detaylı ürün açıklamaları, firmanın ERP stok kodlarıyla eşleştirilir. Kesin eşleşme bulunamadığında yakın adaylar listelenir ve doğru kart insana seçtirilir.",
      "Alt reçete (BOM) kırılımı: Üretilecek ürünün ağacı açılır; hangi bileşenin stoktan karşılanacağı, hangisinin dışarıdan tedarik edileceği talep anında görünür hale gelir.",
      "Yurt içi ve yurt dışı sipariş ayrımı: Para birimi, teslim şekli ve gereken evrak farkları akışa gömülür; ithalat talebi ile yurt içi tedarik talebi aynı hatta, kendi kurallarıyla yürür.",
      "Çok kademeli onay: Talep tutara, kaleme veya birime göre belirlenen onay kademelerine düşer. Onay ve ret gerekçesiyle birlikte kayıt altına alınır; yetki kişiye değil role bağlanır.",
      "Tedarikçiye otomatik talep e-postası: Onaylanan talep için ürün kodu, adet ve teknik açıklamayı içeren e-posta kurumsal hesaptan otomatik oluşturulup gönderilir; gönderim kaydı talebe iliştirilir.",
      "Termin, teslim ve evrak takibi: Tedarikçi dönüşü, teslim tarihi ve ilgili belgeler talebin üzerinde toplanır. Dosyalar SharePoint'te sipariş bazlı klasör düzeninde saklanır.",
      "Fatura ve sipariş eşleştirme: Gelen faturanın hangi talep ve siparişe ait olduğu eşleştirilir; tutar ve miktar farkları işaretlenip sorumluya bildirilir.",
      "Rol bazlı yetkilendirme ve denetim izi: Kim talep açar, kim onaylar, kim yalnız görüntüler ayrı ayrı tanımlanır. Hangi kaydı kimin ne zaman değiştirdiği ve talebin hangi koldan geçtiği izlenebilir kalır.",
      "Microsoft 365 entegrasyonu: Kurumsal hesapla oturum açma, Outlook üzerinden bildirim ve SharePoint dosya yönetimi; ayrı bir kullanıcı/şifre yönetimi gerekmez.",
      "Yapay zeka desteği: Serbest metinli talebin doğru ürün grubuna yönlendirilmesi, tedarikçiden gelen belge ve proforma içeriğinin okunup kaleme bağlanması, eksik veya tutarsız bilginin işaretlenip insana sorulması. Onay ve finansal etkisi olan adımlar kural tabanlı çalışır; karar insanda kalır.",
    ],
    outcome:
      "Konteyner, stok, üretim ve nakit ekranları canlıda; iş zekâsı raporuyla karşılaştırmada bulunan nakit takvimi hatası düzeltildi ve rakamlar birebir tuttu. Yönetici raporları gece yenilenen ayrı bir araç yerine canlı ERP verisine bakan tek platformda toplanıyor.",
  },
  {
    slug: "insaat-satis-odeme-plani",
    short: "İnşaat Satış Sistemi",
    title:
      "Konut ve ofis projesi geliştiren inşaat firması için satış, ödeme planı ve evrak sistemi",
    tag: "Müşteri projesi · Gayrimenkul satışı · Canlı",
    summary:
      "Hazır CRM paketinin ve makrolu Excel dosyasının yerine, satış ekibinin iş akışına göre yazılan sistem: bağımsız bölüm stoğu → talep → canlı ödeme planı → sözleşme, senet ve bordro üretimi → tahsilat ve senet takibi.",
    intro:
      "Konut ve ofis projesi satan inşaat firmalarında satışın gerçek motoru çoğunlukla CRM değil, satış sorumlusunun hazırladığı makrolu bir Excel dosyasıdır: sözleşme, senetler, senet alındı bordrosu, ödeme taahhütnamesi ve ön bilgilendirme formu hepsi bu dosyadan çıkar. Hazır CRM paketi yalnız talep tarafında durur ve bu dosyayı hiç görmez. Bu projede önce mevcut dosyaları ve stok listelerini satır satır inceledik; ardından talep yönetimini, ödeme planı motorunu ve evrak üretimini tek bir hatta birleştiren sistemi tasarladık. İncelemenin en önemli çıktısı şuydu: mevcut hesap dosyasını 'aynen taşımak' doğru değildi, çünkü dosyanın kendi doğrulama hücresi hata veriyordu. Projenin asıl değeri bu motoru doğru yeniden yazmak.",
    highlights: [
      "Mevcut durum tespiti: Fiyat tabloları ile stok listesinin birbirini tutmadığı, eski–yeni bağımsız bölüm numaralarının birebir eşleşmediği, senet sayısının vade sayısına bağlı olmadığı, vade tarihlerinin takvim ayı yerine 30 gün eklediği ve bir arama formülünün yanlış hücreye baktığı tespit edildi. Bulgular müşteriye yazılı sunuldu; doğru davranış yazılı onayla kayda geçiyor.",
      "Bağımsız bölüm stoğu: Kat, tapu net/brüt alanı, teras, bahçe ve depo tahsisleri, cephe, oda sayısı, nitelik, KDV oranı ve liste fiyatı stok kartında tutulur. Satış durumu 'satıldı / müsait' ikilisiyle sınırlı değil; arsa sahibine ait, barter, rezervasyon ve satışa kapalı durumlar da modellenir.",
      "Canlı ödeme planı motoru: Temsilci müşteri karşısında iskontolu fiyat, peşinat, vade ve balon ödemeyi girer; plan anında yeniden hesaplanır. Senet sayısı taksit sayısına eşittir, vadeler takvim ayıyla ilerler, kuruş farkı son taksite yüklenir ve toplamın satış tutarına eşitliği sistem tarafından zorunlu kılınır.",
      "TL ve USD paralel takip: Her tutar kurun sabitlendiği tarihle birlikte iki para biriminde hesaplanır; müşteri çıktısında USD karşılığının görünüp görünmeyeceği ayarlanabilir.",
      "Yetkiye bağlı iç sürüm ve müşteri sürümü: Satış müdürü bugünkü değer (valör) ve marj satırlarını görür; müşteriye giden çıktıda bu satırlar yer almaz. Bu bir yazdırma ayarı değil, rol kuralıdır.",
      "Evrak üretimi: Taşınmaz satış vaadi sözleşmesi ve kapağı, satış ön bilgilendirme formu, senetler (tutar rakam ve yazıyla), senet alındı bordrosu, ödeme taahhütnamesi ve tahsilat makbuzu A4 basılabilir PDF olarak üretilir. Şablonlar sürümlüdür; her belge hangi şablonla üretildiyse kayıtlıdır ve müşteri kartına arşivlenir.",
      "Plan dondurma: Sözleşme imzalandıktan sonra ödeme planı dondurulur; değişiklik yeni sürüm olarak kaydedilir, basılmış senetle sistem hiçbir zaman çelişmez.",
      "Tahsilat ve senet takibi: Satılabilir stok azaldıkça sistemin asıl yükü mevcut satışların tahsilatına kayar; vadesi yaklaşan ve geciken senetler muhasebe ekranında izlenir.",
      "Talep kaynakları ve iletişim: Web sitesi formu ve sosyal medya reklam talepleri sisteme otomatik düşer. E-posta temsilcinin kendi Microsoft 365 kutusundan gönderilir; WhatsApp Business Cloud API ve İleti Yönetim Sistemi uyumlu SMS entegrasyonu kapsamda.",
      "Veri doğruluğu ilkesi: Stok ve fiyat listeleri SharePoint'ten canlı okunmaz; içe aktarılır, doğrulanır ve veritabanı ana kaynak olur. Para hesapları kayan noktayla değil kuruş hassasiyetinde tam sayıyla yapılır.",
    ],
    outcome:
      "Satış ekibinin güvendiği ama hatalı çalışan hesap dosyası, kuralları sistem tarafından zorunlu kılınan bir ödeme planı motoruna dönüştü; talep, sözleşme, senet ve tahsilat aynı kayıt üzerinde birleşti. Sistem canlıda çalışıyor ve yeni başlıklarla geliştirilmeye devam ediyor.",
  },
  {
    slug: "dia-b2b-b2c-ticaret-motoru",
    short: "B2B + B2C E-ticaret",
    title:
      "İthalatçı ve dağıtıcı firma için DIA ERP entegre B2B + B2C ticaret motoru",
    tag: "Müşteri projesi · DIA ERP · B2B + B2C e-ticaret",
    summary:
      "Bayi ağıyla çalışan bir ithalatçı ve dağıtıcı firma için hazır e-ticaret paketi yerine sıfırdan yazılan ticaret motoru: DIA ERP web servisinden senkronlanan stok ve fiyat, müşteri fiyat grubuna göre bayi fiyatı, siteden siparişe ek online iskonto, kanal bazlı kampanya ve her siparişin kaynağını gösteren ölçümleme.",
    intro:
      "Ürünlerini ithal edip hem bayilere (B2B) hem son tüketiciye (B2C) satan firmalarda ticaretin kuralı zaten ERP'nin içindedir: müşteri fiyat grubu, marka bazlı iskonto, döviz alanları ve ürün hattı ayrımı. Sorun, bu kuralın web tarafına doğru taşınamamasıdır. ERP'nin hazır web modülü kampanya kurgusunu ve panelden ürün sıralamasını karşılamıyordu; hazır bir e-ticaret paketi ise firmanın kendi iskonto mantığını paketin şablonuna sığdırmayı dayatır. Bu projede firmaya ait ticaret motorunu Next.js ile sıfırdan yazıyoruz ve kaynak kodu firmaya devrediyoruz. Sistem iki uygulamadan oluşuyor: ERP'den stok, cari, ürün ve fiyat verisi çeken, ürünü zenginleştiren ve kampanyayı yöneten yönetim paneli ile bayi ve son tüketici kanallarını birlikte taşıyan mağaza. AfnCrm'de yıllardır çalıştırdığımız yapı taşları — ERP verisini kaynak kabul etme, rol bazlı yetkilendirme, otomatik e-posta ve denetim izi — DIA tarafına uyarlanıyor.",
    highlights: [
      "İki uygulama, paylaşılan çekirdek: Yönetim paneli ve mağaza ayrı uygulamalar olarak kurulur; ERP bağlantısı, veritabanı ve fiyat motoru ikisinin paylaştığı ortak paketlerde durur. Panelde 'yayınla' denince ürün mağazada görünür — bu bir veritabanı işareti ve sayfa yenileme (revalidate) ile olur, yeniden dağıtım (deploy) gerekmez.",
      "DIA ERP entegrasyonu (JSON REST web servisi): Stok, cari, ürün ve fiyat verisi DIA'nın JSON REST web servisi üzerinden alınır. Web servis çağrıları kontörle ücretlendirildiği için her sayfa görüntülemesinde ERP'ye gidilmez; veri düzenli aralıklarla senkronlanıp veritabanında önbelleklenir, mağaza kendi veritabanından okur.",
      "Fiyat motoru — müşteri fiyat grubu, marka iskontosu ve döviz: Fiyat mağazada elle tutulan ikinci bir tabloda değil, ERP fiyat kartındaki müşteri fiyat grubu, marka bazlı iskonto ve döviz alanlarından hesaplanır. Bayi oturum açtığında kendi grup fiyatını, son tüketici perakende fiyatını görür; fiyatın nasıl oluştuğu tek motorda toplanır.",
      "Siteden siparişe ek online iskonto: Bayi siparişini siteden verdiğinde, ERP'deki grup iskontosunun üzerine kanal teşviki olarak ek bir online iskonto uygulanır. Oran panelden tanımlanır, kural fiyat motorunun içinde çalışır; böylece dijital kanala geçiş bayi için somut bir kazanca bağlanır.",
      "Kanal bazlı kampanya yönetimi: Bayi kanalı ve son tüketici kanalı için ayrı kampanyalar tanımlanır; aynı ürün iki kanalda farklı kampanyaya girebilir. Kampanya süresi, hedef kanal, marka/koleksiyon kapsamı ve kampanyanın grup iskontosuyla nasıl birleşeceği kural olarak tanımlıdır — üst üste binen indirimlerin sonucu rastlantıya bırakılmaz.",
      "Üç ürün hattı tek katalogda: Stoklu ithal ürün, yerli ürün ve proje ürünü ERP'nin özel kod alanıyla ayrılır. Hatta göre stok davranışı, teslim süresi ve satın alma çağrısı değişir; proje ürünü sepete değil teklif talebine gider ve talep satış ekibine düşer.",
      "Ürün zenginleştirme ve sıralama paneli: ERP'den gelen yalın ürün kartı (kod, ad, birim) mağazaya olduğu gibi çıkmaz; görsel, koleksiyon bilgisi, filtre nitelikleri ve açıklama panelde eklenir. Kategori içi sıralama elle belirlenir, hangi ürünün vitrinde önde duracağına ekip karar verir. Ürün açıklaması taslağını yapay zeka ürün kartından hazırlayabilir, yayına insan onayıyla çıkar.",
      "Kurumsal vitrin ve showroom: Markaları, koleksiyonları ve showroomu video ile anlatan kurumsal yüz sistemin parçasıdır. Vitrin ERP stok kartına bağımlı değildir; ERP'de tanımlı olmayan katalog ürünleri de marka ve koleksiyon anlatısı içinde gösterilebilir, ilgilenen ziyaretçi teklif talebine yönlendirilir.",
      "Sosyal medya paylaşım otomasyonu: Yeni ürün, yeni koleksiyon veya yeni ithalat yayına alındığında paylaşım kartı ve metin taslağı hazırlanır; metni yapay zeka ürün verisinden üretir, yayımlanmadan önce insan onayından geçer. Onaysız hiçbir paylaşım yayına çıkmaz.",
      "Ölçümleme — her siparişin ve teklif talebinin kaynağı: Meta reklamlarından, Google reklamlarından ve e-posta kampanyalarından gelen ziyaretçinin kaynak bilgisi ilk temasta yakalanır, oturum boyunca taşınır ve siparişin/teklif talebinin üzerine yazılır. Rapor ekranı hangi kanalın kaç sipariş ve ne ciro getirdiğini kanal, kampanya ve ürün kırılımında gösterir.",
      "Taşınabilirlik ve KVKK: Sistem bulut sağlayıcısına özel servislere bağlanmaz; standart PostgreSQL ve S3 uyumlu dosya deposu kullanılır. Demo bulutta çalışır; üretim kurulumu firmanın kendi sunucusuna taşınabilecek şekilde yapılır; kaynak kod ve veri firmanın denetiminde kalır.",
    ],
    outcome:
      "Bayi ve son tüketici kanalı aynı ürün havuzunun üzerinde kendi fiyat ve kampanya kurallarıyla ayrışıyor; mağaza tarafında elle tutulan ikinci bir fiyat tablosu tutulmuyor, fiyat ERP verisinden hesaplanan tek motorun çıktısı oluyor. Her siparişin ve her teklif talebinin hangi reklamdan veya e-posta kampanyasından geldiği ölçülebilir hale geliyor.",
  },
  {
    slug: "shamashai",
    short: "ShamashAi",
    title: "ShamashAi — BT görünürlüğü ve güvenlik izleme platformu",
    tag: "Kendi ürünümüz · BT görünürlüğü",
    summary:
      "Orta ölçekli işletmeler için BT envanteri ve hafif SIEM platformu: dosya bütünlüğü izleme, yama ve zafiyet takibi, kimlik hijyeni, uzaktan müdahale.",
    intro:
      "ShamashAi, AFN Teknoloji'nin orta ölçekli işletmeler için geliştirdiği BT envanteri ve hafif SIEM platformudur. Büyük kurumsal güvenlik ürünlerinin karmaşıklığı ve maliyeti olmadan, bir işletmenin sunucu, istemci ve ağ cihazlarından oluşan dağınık ortamını tek ekranda görünür kılmayı hedefler.",
    highlights: [
      "Dosya bütünlüğü izleme (FIM): Kritik dizin ve dosyalardaki değişikliklerin tespiti.",
      "Yama yönetimi: Eksik güncellemelerin envanter üzerinden takibi.",
      "Zafiyet takibi: Bilinen zafiyetlerin ve kullanım ömrü dolmuş (EOL) işletim sistemlerinin raporlanması.",
      "Kimlik hijyeni denetimi: Hesap, yetki ve parola politikası uyumsuzluklarının çıkarılması.",
      "Ağ cihazı yapılandırma yedekleme: Switch, firewall ve benzeri cihaz yapılandırmalarının düzenli yedeklenmesi.",
      "İmzalı komutlarla uzaktan müdahale kanalı: Uç noktalarda yalnızca imzalanmış ve yetkilendirilmiş komutların çalıştırılabildiği kontrollü müdahale yolu.",
      "Microsoft 365 denetim kaydı takibi: Bulut tarafındaki oturum ve yönetim olaylarının izlenmesi.",
    ],
    outcome:
      "Dağınık BT ortamı tek ekrandan izlenebilir hale geldi; riskli değişiklikler oluştuğu anda fark ediliyor.",
  },
  {
    slug: "afnriskscan",
    short: "AfnRiskScan",
    title: "AfnRiskScan — kurumsal risk tarama servisi",
    tag: "Kendi ürünümüz · Risk taraması",
    summary:
      "Kurumların dış yüzeyindeki ve Microsoft 365 ortamındaki riskleri tarayıp raporlayan servis. Haftalar süren manuel denetim, otomatik rapora dönüşüyor.",
    intro:
      "AfnRiskScan, kurumların internete açık dış yüzeyindeki ve Microsoft 365 ortamındaki riskleri tarayıp anlaşılır bir rapora dönüştüren servistir. Amaç, bir güvenlik denetimi için teknik ekibin haftalarca elle yaptığı kontrol listesini tekrarlanabilir ve ölçülebilir bir sürece çevirmektir.",
    highlights: [
      "Dış yüzey taraması: Kurumun internete açık servis ve yapılandırmalarındaki risklerin tespiti.",
      "Microsoft 365 ortam kontrolü: Bulut kiracısındaki yapılandırma ve kimlik risklerinin taranması.",
      "Raporlama: Bulguların önceliklendirilmiş, aksiyona dönüştürülebilir bir rapor olarak sunulması.",
    ],
    outcome:
      "Teknik ekibin haftalar süren manuel denetim işi otomatik rapora dönüştü; aynı kontrol düzenli aralıklarla tekrarlanabiliyor.",
    externalUrl: "https://risktarama.com.tr",
    externalLabel: "risktarama.com.tr",
  },
];
