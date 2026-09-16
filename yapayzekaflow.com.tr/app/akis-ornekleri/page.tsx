import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  CalendarCheck,
  Ship,
  Wallet,
  FileCheck2,
  FileInput,
  LineChart,
  Megaphone,
  Package,
  Phone,
  Receipt,
  ShieldCheck,
  Store,
  UserCog,
  Wrench,
} from "lucide-react";
import { NAP, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Akış Örnekleri | İş Akışı Otomasyonu — Yapay Zeka Flow",
  description:
    "Satın alma onayı, izin ve masraf akışı, personel giriş-çıkış, sipariş ve reçete talebi, konteyner takibi, çek-senet nakit takvimi, konut satışında ödeme planı ve evrak üretimi, ERP'den mağazaya ürün yayınlama ve sipariş kaynağı ölçümleme, gelen fatura okuma, servis talebi yönlendirme, sözleşme yenileme ve otomatik raporlama akışlarının adım adım anlatımı.",
  alternates: {
    canonical: `${SITE_URL}/akis-ornekleri/`,
  },
};

const flows = [
  {
    icon: Package,
    id: "satin-alma",
    title: "Satın alma talebi ve onay zinciri",
    trigger: "Departman çalışanının talep formunu doldurması",
    steps: [
      "Talep bütçe kalemi ve tutarla birlikte kaydedilir",
      "Tutara göre onay kademesi otomatik belirlenir (birim yöneticisi → mali işler → genel müdür)",
      "Onaylanan talep satın almaya, ret durumunda gerekçesiyle talep sahibine döner",
      "Sipariş verildiğinde teslim takibi ve fatura eşleştirmesi aynı kayıttan izlenir",
    ],
    gain: "Kimin neyi hangi bütçeden onayladığı kayıtlı; talepler e-posta zincirlerinde kaybolmuyor.",
  },
  {
    icon: Receipt,
    id: "izin-masraf",
    title: "İzin ve masraf onayı",
    trigger: "Personelin izin veya masraf talebi girmesi",
    steps: [
      "Kalan izin hakkı otomatik kontrol edilir, çakışan izinler uyarı üretir",
      "Masraf fişi/faturası eklenir, tutar ve kategori doğrulanır",
      "Yöneticiye onaya düşer, onay sonrası bordro veya muhasebeye iletilir",
      "Aylık özet rapor İnsan Kaynakları ve mali işlere gönderilir",
    ],
    gain: "İzin çakışmaları planlama aşamasında görülüyor; masraf belgesi kaybolmuyor.",
  },
  {
    icon: UserCog,
    id: "personel-giris-cikis",
    title: "Yeni personel giriş ve çıkış akışı",
    trigger: "İnsan Kaynakları'nın işe giriş/çıkış kaydı açması",
    steps: [
      "Göreve göre gereken hesaplar, lisanslar ve erişimler listelenir",
      "BT'ye hesap açma, cihaz teslimi ve kurulum görevleri düşer",
      "Zimmet kaydı oluşturulur, imzalı teslim belgesi kayda bağlanır",
      "Çıkışta aynı liste tersine işler: erişim kapatma, cihaz iadesi, lisans iptali",
    ],
    gain: "Ayrılan personelin açık kalan hesabı ve iade edilmeyen cihazı kalmıyor; denetimde tek listeyle gösterilebiliyor.",
  },
  {
    icon: FileCheck2,
    id: "siparis-recete",
    title: "Sipariş ve reçete (BOM) talebinin ERP ile kontrolü",
    trigger: "Dış ticaret veya satış ekibinin ürün ya da hammadde talebi",
    steps: [
      "Talep tek formdan açılır: ürün kodu, adet, hedef termin ve serbest metinli teknik açıklama",
      "Talep edilen kalemin ERP'de (Netsis) tanımlı olup olmadığı anında sorgulanır",
      "Tanımlıysa güncel stok bakiyesiyle eşleştirilir; talep sahibi stok görünümü üzerinden seçim yapar",
      "Tanımlı değilse süreç ürün kartı açma talebine dallanır, ilgili birime düşer",
      "Üretilecek ürünlerde alt reçete (BOM) açılır; hangi bileşenin stoktan karşılanacağı, hangisinin tedarik edileceği görünür olur",
      "Yurt içi ve yurt dışı talepler kendi kurallarıyla ayrışır (para birimi, teslim şekli, gereken evrak)",
      "Talep tutara veya kaleme göre belirlenen onay kademelerine düşer; onay ve ret gerekçesiyle kaydedilir",
      "Onaylanan talep için tedarikçiye ürün kodu, adet ve teknik açıklamayla otomatik e-posta gönderilir",
      "Tedarikçi dönüşü, termin ve evraklar talebin üzerinde toplanır; dosyalar sipariş bazlı klasör düzeninde saklanır",
      "Gelen fatura ilgili talep ve siparişle eşleştirilir, tutar/miktar farkı işaretlenir",
    ],
    gain: "Bitmiş ürün siparişleri ile yurt dışından gelen hammadde ve yarı mamul talepleri aynı hatta yürür. Üretici hem kendi ürettiği ürünü hem dışarıdan tedarik ettiği bileşeni aynı formdan talep edebilir; ERP'de karşılığı olmayan kalem sisteme sızmaz. Talebin hangi aşamada olduğu ve kimin onayında beklediği her an görünür.",
    highlight: true,
  },
  {
    icon: FileCheck2,
    id: "stok-uygunluk",
    title: "Ürün kodu eşleştirme ve stok uygunluk kontrolü",
    trigger: "Sipariş veya üretim talebinin kaydedilmesi",
    steps: [
      "Talepteki her kalem için ERP'de ürün kartı aranır (kod ve açıklama birlikte değerlendirilir)",
      "Tedarikçinin veya üreticinin kendi kodları, firmanın ERP stok kodlarıyla eşleştirilir",
      "Kesin eşleşme yoksa yakın adaylar listelenir ve doğru kart insana seçtirilir",
      "Stok yeterliyse rezerve edilir; yetersiz kalan miktar otomatik olarak tedarik talebine dönüşür",
      "Mükerrer ürün kartı açılmasının önüne geçilir, kod standardı korunur",
    ],
    gain: "Aynı ürünün farklı kodlarla iki kez açılması ve 'stokta var sanılıp' üretimin durması gibi klasik hatalar akış seviyesinde engellenir. Serbest metinli ürün açıklamasını doğru karta bağlamak yapay zekanın en verimli çalıştığı noktalardan biridir; nihai seçim yine kullanıcıda kalır.",
  },
  {
    icon: Ship,
    id: "konteyner-takibi",
    title: "Konteyner ve ithalat sevkiyat takibi",
    trigger: "Yurt dışı siparişin tedarikçi tarafından yüklenmesi",
    steps: [
      "Konteyner, ilgili yurt dışı siparişe ve ERP'deki kalemlere bağlanarak kaydedilir",
      "Yükleme, tahmini varış ve gümrük aşamaları tarihleriyle tek ekranda izlenir",
      "Proforma, konşimento ve gümrük evrakları konteyner kaydının üzerinde toplanır",
      "Varış tarihi yaklaşan veya gecikmeye düşen konteyner için sorumluya uyarı gider",
      "Mal kabul yapıldığında gelen miktar sipariş ve stokla eşleştirilir, eksik veya fazla işaretlenir",
    ],
    gain: "Dış ticaret ekibinin e-posta zincirlerinde ve Excel listelerinde takip ettiği sevkiyat bilgisi tek kayıtta toplanıyor. Üretim ve satış, hammaddenin ne zaman geleceğini kimseye sormadan görebiliyor. Bu akış bir üretici firmada canlı çalışıyor.",
  },
  {
    icon: Wallet,
    id: "nakit-takvimi",
    title: "Çek, senet ve tahsilattan nakit takvimi",
    trigger: "Her sabah ERP'deki güncel çek, senet, cari ve banka hareketleri",
    steps: [
      "Portföydeki müşteri çekleri ve senetleri vadeleriyle ERP'den canlı okunur",
      "Paranın vadede değil ertesi iş günü hesaba geçtiği kuralı uygulanır; hafta sonu ve tatile düşen vadeler kaydırılır",
      "Borç çekleri ve diğer ödemeler 'çıkacak' tarafına eklenir",
      "Girecek ve çıkacak nakit gün, hafta ve ay kırılımında yan yana gösterilir",
      "Mevcut yönetim raporuyla satır satır karşılaştırma yapılır; fark çıkan gün ayrıca işaretlenir",
    ],
    gain: "Finans yöneticisi sabah ekranı açtığında önümüzdeki günlerin nakit tablosunu canlı veriyle görür. Tek bir kuralın atlanması bile rakamı milyonlarca lira saptırabilir; bu yüzden akış her satırıyla doğrulanıp devreye alındı.",
  },
  {
    icon: Building2,
    id: "konut-odeme-plani",
    title: "Konut satışında ödeme planı ve evrak üretimi",
    trigger: "Satış temsilcisinin bağımsız bölüm seçip müşteriyle görüşmesi",
    steps: [
      "Bağımsız bölüm seçilir; kat, alan, tahsisler, KDV oranı ve liste fiyatı stok kartından otomatik gelir",
      "Temsilci iskontolu fiyat, peşinat, vade ve balon ödemeyi girer; plan müşteri karşısında anında yeniden hesaplanır",
      "Senet sayısı taksit sayısına eşitlenir, vadeler takvim ayıyla ilerler, kuruş farkı son taksite yüklenir",
      "Toplamın satış tutarına eşit olduğu sistem tarafından doğrulanmadan plan kaydedilmez",
      "İskonto satış müdürü onayına düşer; valör ve marj yalnız yetkili rollerde görünür",
      "Onaylanan plandan satış vaadi sözleşmesi, ön bilgilendirme formu, senetler, senet bordrosu ve ödeme taahhütnamesi PDF olarak üretilir",
      "Sözleşme imzalanınca plan dondurulur; değişiklik yeni sürüm olarak kaydedilir",
      "Senet vadeleri tahsilat takibine düşer, yaklaşan ve geciken senetler muhasebe ekranında izlenir",
    ],
    gain: "Makrolu Excel dosyasında elle silinen satırlar, yanlış hücreye bakan formüller ve tutmayan senet toplamları ortadan kalkar. Kural insanın dikkatine değil sisteme bağlanır; basılan her senet sistemdeki planla birebir aynıdır.",
    highlight: true,
  },
  {
    icon: Store,
    id: "urun-yayinlama",
    title: "ERP'den mağazaya ürün yayınlama",
    trigger: "ERP senkronunda yeni ürün kartının ya da değişen fiyat, stok ve iskonto alanlarının görülmesi",
    steps: [
      "Ürün, stok, cari ve fiyat verisi ERP'nin JSON tabanlı web servisinden belirli aralıklarla çekilip veritabanına yazılır",
      "Her sayfa görüntülemesinde ERP'ye gidilmez; mağaza kendi veritabanındaki güncel kopyayı okur, servis kontörü boşa harcanmaz",
      "Ürün hattı (stoklu ithal ürün, yerli ürün, proje ürünü) ERP'deki özel kod alanından okunur; hatlar bu alandan ayrışır",
      "Yönetim panelinde ürün zenginleştirilir: görsel, koleksiyon bağlantısı, vitrin sırası ve arama etiketleri",
      "Yalın ürün kartından açıklama taslağını yapay zeka hazırlar; metni onaylayan, kısaltan veya değiştiren içerik sorumlusudur",
      "Fiyat, müşteri fiyat grubu, marka bazlı iskonto ve döviz alanlarından hesaplanır; bayi kanalında grup iskontosuna ek online iskonto uygulanır",
      "Panelden 'yayınla' denince ürün mağazada görünür: veritabanındaki işaret değişir ve sayfa yenilenir, yeniden yayına (deploy) gerek kalmaz",
      "ERP'de karşılığı olmayan katalog ürünleri yalnız kurumsal vitrinde gösterilir",
    ],
    gain: "Bir ürünün mağazada ne zaman, hangi görsel ve hangi sırayla görüneceğine teknik ekibin yayın takvimi değil, panele giren içerik sorumlusu karar verir. Panelden sıralama, ERP'nin hazır web modülünde yapılamadığı için akışın içine alınır; fiyat tek bir yerden, ERP alanlarından hesaplanır. Bu akış, bayi ağıyla çalışan bir ithalatçı ve dağıtıcı firma için kuruluyor.",
    highlight: true,
  },
  {
    icon: LineChart,
    id: "siparis-kaynak-olcumu",
    title: "Sipariş ve teklif talebinin kaynak ölçümlemesi",
    trigger: "Ziyaretçinin reklamdan, e-posta kampanyasından veya arama sonucundan siteye girmesi",
    steps: [
      "Gelen ziyaretin kaynağı bağlantı etiketinden okunur ve ziyaretçinin oturumuna yazılır (reklam kampanyası, e-posta kampanyası, arama, doğrudan giriş)",
      "Ziyaretçi sipariş verdiğinde veya teklif talebi açtığında kaynak bilgisi kaydın üzerine kalıcı olarak işlenir",
      "Bayi kanalı ile son tüketici kanalı ayrı sayılır; aynı kampanyanın iki kanalda farklı sonuç vermesi görünür olur",
      "Teklif talebi satış ekibine düşer; talep siparişe döndüğünde kaynak etiketi sipariş kaydında da taşınır",
      "Kaynak kırılımı kendi veritabanımızda tutulur; ciro kanal ve kampanya bazında raporlanır",
      "Özet rapor üretilir: kanal, kampanya, marka ve koleksiyon kırılımında talep sayısı, sipariş sayısı ve tutar",
    ],
    gain: "'Reklam verdik ama ne getirdi' sorusunun cevabı tahminle değil kayıtla verilir. Hangi kampanyanın sipariş ürettiği, hangisinin yalnız ziyaret getirdiği ve bayi ile son tüketicinin hangi kanaldan geldiği ayrışır; bütçe bu tabloya bakılarak yönlendirilir.",
  },
  {
    icon: Megaphone,
    id: "sosyal-paylasim",
    title: "Yeni ürün, koleksiyon ve ithalatta sosyal medya paylaşımı",
    trigger: "Panelden yeni ürünün, yeni koleksiyonun veya yeni gelen ithalat partisinin yayına alınması",
    steps: [
      "Yayına alınan ürün ya da koleksiyon paylaşım kuyruğuna düşer, aynı partiden gelen ürünler tek duyuruda gruplanır",
      "Ürün kartındaki marka, koleksiyon ve özellik bilgilerinden paylaşım metni taslağını yapay zeka hazırlar",
      "Taslak, mecraya göre uzunluk ve etiket önerisiyle birlikte pazarlama sorumlusunun onay ekranına düşer",
      "Sorumlu metni düzenler, görseli seçer, paylaşım saatini belirler; onaylanmayan hiçbir içerik yayına çıkmaz",
      "Onaylanan paylaşım planlanan saatte mecralara gönderilir ve bağlantısına kampanya etiketi eklenir",
      "Bu etiketten gelen ziyaret, sipariş ve teklif talepleri kaynak ölçümleme akışına bağlanır",
    ],
    gain: "Yeni gelen ürünün duyurulması kimsenin aklında tutmasına kalmaz; paylaşım, ürün yayına alındığı anda kuyruğa girer. Yapay zeka yalnız ilk taslağı yazar; yayına çıkan metin, görsel ve zamanlama her zaman insan onayından geçer, hangi paylaşımın ne getirdiği de ölçülebilir kalır.",
  },
  {
    icon: FileInput,
    id: "gelen-belge",
    title: "Gelen fatura ve irsaliyenin okunup kayda bağlanması",
    trigger: "Muhasebe adresine düşen e-posta eki veya taranan belge",
    steps: [
      "Belge okunur; tedarikçi, tarih, tutar ve belge numarası çıkarılır",
      "Mevcut sipariş veya cari kayıtla eşleştirilir",
      "Tutar farkı veya eksik bilgi varsa işaretlenip sorumluya bildirilir",
      "Eşleşen belge ilgili kayda eklenir, arşiv düzeni otomatik korunur",
    ],
    gain: "Belge girişinde elle yazım hatası azalıyor; eşleşmeyen faturalar gözden kaçmıyor.",
  },
  {
    icon: Wrench,
    id: "servis-talebi",
    title: "Servis ve arıza talebinin yönlendirilmesi",
    trigger: "Müşteri veya çalışanın destek talebi açması",
    steps: [
      "Talep konusuna göre sınıflandırılır ve önceliklendirilir",
      "İlgili ekibe veya teknisyene atanır, süre taahhüdü başlar",
      "Süre aşımında bir üst kademeye otomatik yükseltilir",
      "Kapanışta çözüm notu ve memnuniyet sorusu kaydedilir",
    ],
    gain: "Talepler sırasını bekliyor, aciller öne geçiyor; hangi konunun ne kadar sürdüğü ölçülebiliyor.",
  },
  {
    icon: CalendarCheck,
    id: "sozlesme-belge",
    title: "Sözleşme ve belge yenileme takibi",
    trigger: "Belge geçerlilik tarihine kalan gün sayısı",
    steps: [
      "Sözleşme, sigorta, lisans ve sertifika bitiş tarihleri izlenir",
      "60/30/7 gün öncesinde sorumluya hatırlatma gider",
      "Yenileme süreci bir onay akışı olarak açılır",
      "Yenilenmeyen belgeler risk listesinde görünür kalır",
    ],
    gain: "Süresi dolan lisans veya sertifika sürpriz olmuyor; yenileme kimseye bağlı kalmıyor.",
  },
  {
    icon: ShieldCheck,
    id: "periyodik-rapor",
    title: "Periyodik rapor üretimi",
    trigger: "Zamanlayıcı (haftalık, aylık veya dönem sonu)",
    steps: [
      "Farklı sistemlerden veri toplanır ve birleştirilir",
      "Şablona göre tablo ve özet hazırlanır",
      "İlgili yöneticilere e-posta ile gönderilir",
      "Beklenen aralık dışındaki değerler ayrıca uyarı olarak işaretlenir",
    ],
    gain: "Rapor hazırlamak için harcanan saatler ortadan kalkıyor; herkes aynı formatta veriye bakıyor.",
  },
];

export default function AkisOrnekleriPage() {
  const howToSchema = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: "Sipariş ve reçete talebinin ERP ile kontrol edilerek tedarikçiye iletilmesi",
    description:
      "Ürün veya hammadde talebinin ERP'de kontrol edilip, stokla eşleştirilip, onay sonrası tedarikçiye otomatik iletilmesini sağlayan iş akışı.",
    totalTime: "PT5M",
    step: flows
      .find((flow) => flow.id === "siparis-recete")!
      .steps.map((text, index) => ({
        "@type": "HowToStep",
        position: index + 1,
        name: `Adım ${index + 1}`,
        text,
      })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }}
      />

      <section className="relative overflow-hidden border-b border-flow-border/60">
        <div className="flow-glow pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto max-w-6xl px-4 py-16">
          <h1 className="text-4xl font-extrabold">Akış Örnekleri</h1>
          <p className="mt-4 max-w-3xl text-lg text-flow-light/80">
            Aşağıdaki akışlar farklı departmanlarda en sık kurduğumuz
            otomasyonlar. Her biri bir tetikleyiciyle başlar, koşullara göre
            ilerler ve arkasında denetlenebilir bir kayıt bırakır.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="grid gap-6 md:grid-cols-2">
          {flows.map(({ icon: Icon, id, title, trigger, steps, gain, highlight }) => (
            <article
              key={id}
              id={id}
              className={`flex flex-col rounded-2xl border p-7 ${
                highlight
                  ? "border-flow-cyan/50 bg-flow-panel"
                  : "border-flow-border bg-flow-card"
              }`}
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-flow-cyan/15 text-flow-cyan">
                <Icon className="h-6 w-6" aria-hidden="true" />
              </span>
              <h2 className="mt-4 text-xl font-bold">{title}</h2>

              <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-flow-light/50">
                Tetikleyici
              </p>
              <p className="mt-1 text-sm text-flow-light/80">{trigger}</p>

              <ol className="mt-5 space-y-2 text-sm text-flow-light/80">
                {steps.map((step, index) => (
                  <li key={step} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-flow-panel text-[11px] font-bold text-flow-cyan">
                      {index + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>

              <p className="mt-6 rounded-xl bg-flow-deep p-4 text-sm leading-relaxed text-flow-light/70">
                {gain}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="border-t border-flow-border/60 bg-flow-deep">
        <div className="mx-auto max-w-4xl px-4 py-16 text-center">
          <h2 className="text-3xl font-extrabold">
            Kendi akışınızı tasarlayalım
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-flow-light/80">
            Süreçler her şirkette farklı yürür. Tek bir akışı pilot olarak
            kurup çalıştığını gördükten sonra diğerlerine geçiyoruz.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href={NAP.phoneHref}
              className="flex items-center gap-2 rounded-xl bg-flow-cyan px-7 py-4 text-base font-bold text-flow-deep transition-colors hover:bg-flow-mint"
            >
              <Phone className="h-5 w-5" aria-hidden="true" />
              {NAP.phoneDisplay}
            </a>
            <Link
              href="/nasil-calisir/"
              className="flex items-center gap-2 rounded-xl border border-flow-border px-7 py-4 text-base font-semibold text-flow-light transition-colors hover:bg-flow-card hover:text-white"
            >
              Nasıl çalıştığını okuyun
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
