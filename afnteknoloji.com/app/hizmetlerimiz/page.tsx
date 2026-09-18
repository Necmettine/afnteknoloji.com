import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { hizmetler } from "@/lib/content";
import { ArrowRight } from "lucide-react";

export const metadata = { title: "Hizmetlerimiz | AFN Teknoloji" };

export default function HizmetlerPage() {
  return (
    <main>
      <Header />
      <section className="min-h-screen bg-[#0A0E1A] pt-32 pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-16 text-center">
            <span className="text-sm font-semibold uppercase tracking-widest text-[#F5A623]">Ne Yapıyoruz?</span>
            <h1 className="mt-3 mb-4 text-4xl font-extrabold">Hizmetlerimiz</h1>
            <p className="mx-auto max-w-xl text-gray-400">
              Kurumsal BT altyapınızı güçlendirmek için kapsamlı hizmet portföyümüzle yanınızdayız.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Object.entries(hizmetler).map(([slug, item]) => (
              <a
                key={slug}
                href={`/hizmetlerimiz/${slug}`}
                className="gradient-border group rounded-2xl p-6 transition-all hover:-translate-y-1 hover:border-[#F5A623]/50"
              >
                <div className="mb-4 text-4xl">{item.icon}</div>
                <h2 className="mb-2 font-bold text-white transition-colors group-hover:text-[#F5A623]">{item.title}</h2>
                <p className="mb-4 text-sm leading-relaxed text-gray-500">{item.desc}</p>
                <span className="flex items-center gap-1 text-sm font-semibold text-[#F5A623]">
                  Detaylar <ArrowRight className="h-4 w-4" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
