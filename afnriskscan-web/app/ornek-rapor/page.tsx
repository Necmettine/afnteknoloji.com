import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Siber Risk Raporu Örneği | AfnRiskScan HTML Sunum Raporu",
  description:
    "AfnRiskScan örnek siber risk raporu; yönetici özeti, güvenlik skoru, attack timeline, teknik kanıt, öncelikli aksiyonlar ve rapor çıktısı modelini gösterir.",
  alternates: {
    canonical: "/ornek-rapor",
  },
};

const reportPoints = [
  "Yöneticiye okunabilir güvenlik skoru ve risk özeti",
  "Kritik risk zinciri ve attack timeline anlatımı",
  "Teknik ekip için varlık, servis, port ve kanıt görünürlüğü",
  "Düzeltme önceliği, iş etkisi ve doğrulama yöntemi",
  "HTML olarak açılıp PDF çıktısına dönüştürülebilen sunum formatı",
];

export default function SampleReportPage() {
  return (
    <main className="seo-page">
      <section className="seo-hero">
        <Link className="brand" href="/">
          <span className="brand-mark">A</span>
          <span>Afn<span>Risk</span>Scan</span>
        </Link>
        <h1>Siber risk raporu örneği</h1>
        <p>
          AfnRiskScan raporu yalnızca açık port listesi değildir. Yönetici özeti,
          güvenlik skoru, attack timeline, teknik kanıt ve düzeltme planını aynı
          dosyada birleştirir.
        </p>
        <div className="seo-actions">
          <Link className="primary-button" href="/reports/afn-presentation-sample.html" target="_blank">
            HTML raporu aç
          </Link>
          <Link className="secondary-button" href="/#contact">Demo Talep Et</Link>
        </div>
      </section>

      <section className="media-section report-landing">
        <div className="media-copy">
          <h2>Raporda ne görürsünüz?</h2>
          <p>
            Örnek HTML rapor, teknik bulguyu karar verilebilir hale getiren sunum
            formatını gösterir. Amaç, IT ekibinin neyi düzelteceğini ve yönetimin
            hangi riske neden öncelik vereceğini aynı yerden okuyabilmesidir.
          </p>
          <ul>
            {reportPoints.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </div>
        <figure className="report-shot">
          <span>Örnek HTML sunum raporu</span>
          <Link href="/reports/afn-presentation-sample.html" target="_blank">
            <Image
              src="/screenshots/afnriskscan-presentation-html.png"
              alt="AfnRiskScan örnek HTML siber risk raporu ekran görüntüsü"
              width={1440}
              height={1400}
              sizes="(max-width: 1080px) 100vw, 680px"
            />
          </Link>
        </figure>
      </section>

      <section className="seo-related">
        <h2>İlgili sayfalar</h2>
        <div>
          <Link href="/siber-risk-raporu">Siber risk raporu</Link>
          <Link href="/ai-destekli-zafiyet-raporu">AI destekli zafiyet raporu</Link>
          <Link href="/afnriskscan-ce">AfnRiskScan CE</Link>
          <Link href="/zafiyet-tarama">Kurumsal zafiyet tarama</Link>
        </div>
      </section>
    </main>
  );
}
