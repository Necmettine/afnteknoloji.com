import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AfnRiskScan | Enterprise Cyber Risk Assessment Platform",
  description:
    "Run internal discovery, authenticated audits, passive security checks, external attack-surface analysis, Microsoft 365 review, and AI-assisted risk reporting with AfnRiskScan.",
  alternates: {
    canonical: "/en",
  },
  openGraph: {
    title: "AfnRiskScan | Enterprise Cyber Risk Assessment Platform",
    description:
      "See real enterprise risk with authenticated audits, passive checks, external surface analysis, AI analysis, and executive-ready reporting.",
    url: "https://risktarama.com.tr/en",
    siteName: "AfnRiskScan",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/og-image.svg",
        width: 1200,
        height: 630,
        alt: "AfnRiskScan enterprise cyber risk assessment platform",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AfnRiskScan | Enterprise Cyber Risk Assessment Platform",
    description:
      "Internal discovery, authenticated audits, passive checks, AI analysis, and executive-ready cyber risk reporting.",
    images: ["/og-image.svg"],
  },
};

export default function EnglishLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
