import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HeroSectionEn from "@/components/en/HeroSectionEn";
import PartnerCardsEn from "@/components/en/PartnerCardsEn";
import MicrosoftServicesEn from "@/components/en/MicrosoftServicesEn";
import VideoSectionEn from "@/components/en/VideoSectionEn";
import ServicesAccordionEn from "@/components/en/ServicesAccordionEn";
import TrustSectionEn from "@/components/en/TrustSectionEn";
import LogoCarouselEn from "@/components/en/LogoCarouselEn";
import CTASectionEn from "@/components/en/CTASectionEn";

export const metadata = {
  title: "AFN Technology | Corporate IT Support & Consultancy in Istanbul",
  description:
    "AFN Teknoloji is an Istanbul-based IT company providing corporate IT support, on-site and remote maintenance, server and network infrastructure, cyber security, Microsoft 365, VMware and Veeam solutions to 500+ companies in Turkey.",
  alternates: {
    canonical: "https://afnteknoloji.com/en",
    languages: { tr: "https://afnteknoloji.com", en: "https://afnteknoloji.com/en" },
  },
};

export default function EnglishHome() {
  return (
    <main>
      <Header />
      <HeroSectionEn />
      <PartnerCardsEn />
      <MicrosoftServicesEn />
      <VideoSectionEn />
      <ServicesAccordionEn />
      <TrustSectionEn />
      <LogoCarouselEn />
      <CTASectionEn />
      <Footer />
    </main>
  );
}
