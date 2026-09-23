import type { Metadata } from "next";
import { IBM_Plex_Sans, JetBrains_Mono } from "next/font/google";
import { GoogleAnalytics } from "../components/GoogleAnalytics";
import { SchemaMarkup } from "../components/SchemaMarkup";
import { RevealOnScroll } from "../components/RevealOnScroll";
import { CyberBackground } from "../components/CyberBackground";
import "./globals.css";
import "./redesign.css";

const plexSans = IBM_Plex_Sans({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plex",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-mono-jb",
  display: "swap",
});
const googleSiteVerification = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION;

export const metadata: Metadata = {
  metadataBase: new URL("https://risktarama.com.tr"),
  title: "AfnRiskScan | Kurumsal Siber Risk Denetim Platformu",
  description:
    "AfnRiskScan ile iç ağ keşfi, kimlikli audit, pasif güvenlik kontrolleri, dış yüzey analizi, Microsoft 365 denetimi ve AI destekli risk raporlaması yapın.",
  keywords:
    "ağ güvenliği, zafiyet tarama, siber güvenlik, FortiGate denetim, Windows audit, Active Directory audit, Microsoft 365 security, risk analizi, exposure management",
  alternates: {
    canonical: "/",
    languages: {
      "tr-TR": "/",
      "en-US": "/en",
    },
  },
  openGraph: {
    title: "AfnRiskScan | Kurumsal Siber Risk Denetim Platformu",
    description:
      "Ağınızdaki gerçek riski görün. Kimlikli denetim, pasif kontroller, dış yüzey analizi, AI analizi ve yöneticiye hazır raporlama.",
    url: "https://risktarama.com.tr",
    siteName: "AfnRiskScan",
    locale: "tr_TR",
    type: "website",
    images: [
      {
        url: "/og-image.svg",
        width: 1200,
        height: 630,
        alt: "AfnRiskScan kurumsal siber risk denetim platformu",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AfnRiskScan | Kurumsal Siber Risk Denetim Platformu",
    description:
      "İç ağ keşfi, kimlikli audit, pasif kontroller, AI analizi ve yöneticiye hazır siber risk raporu.",
    images: ["/og-image.svg"],
  },
  ...(googleSiteVerification
    ? {
        verification: {
          google: googleSiteVerification,
        },
      }
    : {}),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" className="h-full scroll-smooth">
      <body className={`${plexSans.variable} ${jetbrainsMono.variable} min-h-full flex flex-col bg-[#05080c] text-slate-100`}>
        <CyberBackground />
        <GoogleAnalytics />
        <SchemaMarkup />
        <RevealOnScroll />
        {children}
      </body>
    </html>
  );
}
