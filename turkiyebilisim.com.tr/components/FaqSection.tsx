export const faqItems = [
  {
    q: "İstanbul'da kurumsal IT destek firması arıyorum, hangi bölgelere hizmet veriyorsunuz?",
    a: "Türkiye Bilişim, Maltepe ve Beylikdüzü ofislerinden İstanbul'un hem Anadolu yakasına hem Avrupa yakasına yerinde kurumsal BT destek hizmeti verir. İstanbul dışındaki lokasyonlar için uzaktan destek modeliyle Türkiye geneline hizmet sağlanır.",
  },
  {
    q: "Kurumsal BT destek anlaşması nasıl yapılır?",
    a: "Önce mevcut altyapının keşfi yapılır: sunucu, ağ, güvenlik duvarı, yedekleme yapısı ve kullanıcı sayısı çıkarılır. Ardından destek kapsamı, müdahale yöntemi (yerinde veya uzaktan) ve çağrı akışı belirlenir, kuruma özel teklif hazırlanır. Talebinizi iletişim sayfamızdan ya da +90 216 572 50 40 numarasından iletebilirsiniz.",
  },
  {
    q: "Sunucu ve PC bakım-destek hizmeti neleri kapsıyor?",
    a: "PC, sunucu ve çevre birimleri için periyodik bakım, arıza müdahalesi, yapılandırma ve izleme çalışmalarını kapsar. Saha (yerinde) ve uzaktan destek seçenekleri birlikte kullanılarak kesintisiz operasyon hedeflenir.",
  },
  {
    q: "Ağ güvenliği ve güvenlik duvarı (firewall) kurulumu yapıyor musunuz?",
    a: "Evet. Ağ mimarisi tasarımı, güvenlik duvarı yapılandırması, VPN kurulumu, ağ segmentasyonu ve optimizasyon hizmetleri sunuyoruz. Fortinet başta olmak üzere kurumsal güvenlik ürünlerinde kurulum, bakım ve destek desteği veriyoruz.",
  },
  {
    q: "Veri yedekleme ve felaket kurtarma çözümü kuruyor musunuz?",
    a: "Evet. Veeam tabanlı yedekleme ve felaket kurtarma senaryolarını kuruyor, yedeklerin doğrulanması ve geri dönüş planlaması dahil olmak üzere veri bütünlüğünü koruyacak şekilde yapılandırıyoruz.",
  },
  {
    q: "Microsoft 365 lisanslama ve kurulum desteği veriyor musunuz?",
    a: "Evet. Microsoft 365 lisanslama, kurulum, yapılandırma ve kullanıcı desteği hizmet kapsamımızda yer alır. Microsoft, Huawei, VMware, Veeam, Fortinet ve Zimbra ekosistemlerinde proje ve destek deneyimimiz bulunuyor.",
  },
  {
    q: "Yardım masası (help desk) hizmeti nasıl çalışıyor?",
    a: "Çağrı bazlı yürütülen BT operasyonlarında çağrı alma, yönlendirme, takip ve çözüm süreçlerini 7/24 yönetiyoruz. Destek taleplerinizi destek sayfamız üzerinden açabilir, süreci tek noktadan takip edebilirsiniz.",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": "https://turkiyebilisim.com.tr/#faq",
  mainEntity: faqItems.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.a,
    },
  })),
};

export default function FaqSection() {
  return (
    <section id="sss" className="section-shell py-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <style>{`
        details.faq-item { border-radius: 24px; overflow: hidden; border: 1px solid #E2E8F0; background: #ffffff; box-shadow: 0 2px 12px rgba(15, 23, 42, 0.06); margin-bottom: 14px; }
        details.faq-item summary { display: flex; align-items: center; justify-content: space-between; gap: 16px; padding: 22px 26px; cursor: pointer; color: #1e293b; font-weight: 700; font-size: 16px; list-style: none; -webkit-tap-highlight-color: transparent; user-select: none; }
        details.faq-item summary::-webkit-details-marker { display: none; }
        details.faq-item summary::marker { display: none; }
        details.faq-item[open] summary { color: #0891B2; background: rgba(6,182,212,0.05); border-bottom: 1px solid #E2E8F0; }
        details.faq-item .faq-arrow { transition: transform 0.25s; flex-shrink: 0; color: #94a3b8; }
        details.faq-item[open] .faq-arrow { transform: rotate(180deg); color: #06B6D4; }
        details.faq-item .faq-body { padding: 18px 26px 24px; color: #475569; font-size: 15px; line-height: 1.9; }
      `}</style>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="lg:max-w-2xl">
            <span className="text-sm font-semibold uppercase tracking-widest text-[#06B6D4]">
              Sıkça Sorulan Sorular
            </span>
            <h2 className="mt-3 text-4xl font-extrabold text-slate-900">
              Kurumsal BT desteği hakkında <span className="text-gradient">merak edilenler</span>
            </h2>
            <p className="mt-5 text-base leading-8 text-slate-600">
              İstanbul&apos;da kurumsal BT desteği, sunucu bakımı, ağ güvenliği ve yedekleme
              konularında bize en sık gelen soruları ve kısa yanıtlarını derledik.
            </p>
          </div>

          <div className="panel-surface flex-shrink-0 rounded-2xl px-6 py-5 lg:w-[360px]">
            <div className="text-sm text-slate-500">Sorunuz listede yok mu?</div>
            <a
              href="/iletisim"
              className="mt-1 block text-lg font-bold text-[#0E7490] transition-colors hover:text-[#06B6D4]"
            >
              Bize ulaşın →
            </a>
            <a
              href="tel:+902165725040"
              className="mt-2 block text-sm font-semibold text-slate-600 transition-colors hover:text-[#0891B2]"
            >
              +90 216 572 50 40
            </a>
          </div>
        </div>

        <div>
          {faqItems.map((item, i) => (
            <details key={item.q} className="faq-item" open={i === 0 || undefined}>
              <summary>
                <span>{item.q}</span>
                <span className="faq-arrow">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </span>
              </summary>
              <div className="faq-body">{item.a}</div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
