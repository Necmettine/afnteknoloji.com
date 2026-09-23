import { faqs } from "@/lib/faq-data";

type FAQItem = { q: string; a: string };

// Varsayilan kullanim (ana sayfa): lib/faq-data icindeki tum kategoriler.
// `items` verilirse (ornek: /kurumsal-it-destek) o sayfada GORUNEN sorular
// isaretlenir. Google ve OpenAI, sayfada gorunmeyen icerige dayali FAQPage
// isaretlemesini kabul etmedigi icin `items` her zaman sayfadaki gorunur
// SSS bolumuyle ayni kaynaktan beslenmelidir.
export default function FAQSchema({ items }: { items?: FAQItem[] }) {
  const entries: FAQItem[] =
    items ?? faqs.flatMap((category) => category.questions);

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: entries.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
    />
  );
}
