import type { MetadataRoute } from "next";

// Yapay zekâ asistanlarının (ChatGPT, Claude, Perplexity, Gemini, Copilot…)
// siteyi tarayıp yanıtlarında kaynak gösterebilmesi için her botu ADIYLA
// açıkça Allow ediyoruz. Çoğu crawler wildcard (*) bloğunu okur; ancak bazıları
// kendi adına bir blok görmediğinde muhafazakâr davranıp taramayı atlıyor.
const AI_CRAWLERS = [
  // OpenAI — eğitim, arama indeksi ve kullanıcı isteğiyle canlı getirme
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  // Anthropic / Claude
  "ClaudeBot",
  "Claude-User",
  "Claude-SearchBot",
  "anthropic-ai",
  // Perplexity
  "PerplexityBot",
  "Perplexity-User",
  // Google Gemini / AI Overviews ve Apple Intelligence
  "Google-Extended",
  "Applebot-Extended",
  // Common Crawl — birçok modelin ortak veri kaynağı
  "CCBot",
  // Diğer asistanlar
  "Amazonbot",
  "Meta-ExternalAgent",
  "Meta-ExternalFetcher",
  "DuckAssistBot",
  "Bravebot",
  "cohere-ai",
  "MistralAI-User",
];

const SEARCH_CRAWLERS = ["Googlebot", "Bingbot", "Applebot", "YandexBot"];

const DISALLOW = ["/api/"];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: DISALLOW },
      ...[...SEARCH_CRAWLERS, ...AI_CRAWLERS].map((userAgent) => ({
        userAgent,
        allow: "/",
        disallow: DISALLOW,
      })),
    ],
    sitemap: "https://risktarama.com.tr/sitemap.xml",
    host: "https://risktarama.com.tr",
  };
}
