"use client";

import { useEffect, useState } from "react";
import { ArrowRight, Shield, CheckCircle, Zap } from "lucide-react";
import ITInfraDiagram from "./ITInfraDiagram";

const slides = [
  {
    title: "Şirketinizin tüm BT operasyonlarını tek noktadan yönetin.",
    desc: "Sunucu, ağ, güvenlik, Microsoft 365, yedekleme ve kullanıcı desteği hizmetlerini tek sözleşme altında sunuyoruz.",
  },
  {
    title: "Kendi BT departmanınız varmış gibi çalışın.",
    desc: "Uzman mühendis ekibimizle altyapınızı yönetiyor, sorunları oluşmadan tespit ediyor ve iş sürekliliğinizi koruyoruz.",
  },
  {
    title: "BT sorunlarıyla değil, işinizle ilgilenin.",
    desc: "AFN Teknoloji; güvenlik, yedekleme, sunucu ve kullanıcı desteği hizmetlerini tek elden yönetir.",
  },
  {
    title: "Siber riskleri azaltın, kesintileri önleyin, maliyetleri kontrol altına alın.",
    desc: "Kurumsal BT altyapınızı uzman ekibimizle 7/24 yönetin.",
  },
];

const features = [
  "ISO 27001 Sertifikalı",
  "Microsoft Silver Partner",
  "Ücretsiz Analiz",
];

export default function HeroSection() {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setIdx((i) => (i + 1) % slides.length), 3000);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="hero-tech relative min-h-screen flex items-center overflow-hidden">
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: "url('/hero-bg.svg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          zIndex: 1,
          opacity: 1,
        }}
      />

      <div className="absolute inset-0 z-[2]">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="absolute h-20 w-1 animate-pulse rounded-full bg-gradient-to-b from-transparent via-[#F5A623]/30 to-transparent"
            style={{
              left: `${15 + i * 15}%`,
              top: `${20 + (i % 3) * 20}%`,
              animationDelay: `${i * 0.5}s`,
              animationDuration: `${3 + i}s`,
            }}
          />
        ))}
      </div>

      <div className="relative mx-auto max-w-7xl px-4 pt-32 pb-20 sm:px-6 lg:px-8" style={{ zIndex: 10 }}>
        <div className="grid items-center gap-16 lg:grid-cols-2">
          <div>
            <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-[#F5A623]/20 bg-[#F5A623]/10 px-4 py-2 text-sm font-medium text-[#F5A623] backdrop-blur-sm">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#F5A623] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#F5A623]" />
              </span>
              Türkiye&apos;nin Güvenilir BT Çözüm Ortağı
            </div>

            <h1 className="mb-4 text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl">
              <span className="text-gradient relative">
                {slides[idx].title}
                <Zap className="absolute top-0 -right-8 hidden h-6 w-6 animate-pulse text-[#F5A623] sm:block" />
              </span>
            </h1>

            <p className="mb-8 max-w-lg text-lg leading-relaxed text-gray-400 min-h-[3.5rem]">
              {slides[idx].desc}
            </p>

            <div className="mb-8 flex flex-wrap gap-3">
              {features.map((feature, i) => (
                <div
                  key={i}
                  className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-sm text-gray-300"
                >
                  <CheckCircle className="h-4 w-4 text-[#F5A623]" />
                  {feature}
                </div>
              ))}
            </div>

            <div className="mb-10 grid max-w-md grid-cols-3 gap-6">
              <div className="relative">
                <div className="text-gradient text-3xl font-black sm:text-4xl">500+</div>
                <div className="mt-1 text-sm text-gray-400">Mutlu Müşteri</div>
                <div className="absolute top-1/2 -right-3 hidden h-8 w-px -translate-y-1/2 bg-white/10 sm:block" />
              </div>
              <div className="relative">
                <div className="text-gradient text-3xl font-black sm:text-4xl">10+</div>
                <div className="mt-1 text-sm text-gray-400">Yıl Deneyim</div>
                <div className="absolute top-1/2 -right-3 hidden h-8 w-px -translate-y-1/2 bg-white/10 sm:block" />
              </div>
              <div>
                <div className="text-gradient text-3xl font-black sm:text-4xl">7/24</div>
                <div className="mt-1 text-sm text-gray-400">Teknik Destek</div>
              </div>
            </div>

            <div className="flex flex-wrap gap-4">
              <a
                href="#hizmetler"
                className="group flex items-center gap-2 rounded-xl bg-[#F5A623] px-7 py-4 font-bold text-black transition-all hover:-translate-y-0.5 hover:bg-[#FFD700] hover:shadow-xl hover:shadow-orange-500/30 active:scale-95"
              >
                Hizmetlerimiz
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href="/iletisim"
                className="group glass flex items-center gap-2 rounded-xl border border-white/10 px-7 py-4 font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-white/10"
              >
                <Shield className="h-5 w-5 text-[#F5A623]" />
                Ücretsiz Analiz
              </a>
            </div>

            <div className="mt-10 flex items-center gap-4 border-t border-white/5 pt-6">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#0A0E1A] bg-gradient-to-br from-[#F5A623] to-[#FFD700] text-xs font-bold text-[#0A0E1A]"
                  >
                    {String.fromCharCode(64 + i)}
                  </div>
                ))}
              </div>
              <div className="text-sm">
                <span className="font-medium text-white">500+ firma</span>
                <span className="text-gray-400"> bizi tercih ediyor</span>
              </div>
            </div>
          </div>

          <div className="relative hidden items-center justify-center lg:flex">
            <div className="absolute inset-0 scale-75 rounded-full bg-[#F5A623]/10 blur-3xl" />
            <div className="relative z-10">
              <ITInfraDiagram />
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 animate-bounce flex-col items-center gap-2">
        <span className="text-xs uppercase tracking-widest text-gray-500">Aşağı Kaydır</span>
        <div className="flex h-10 w-6 justify-center rounded-full border-2 border-white/20 pt-2">
          <div className="h-3 w-1.5 animate-pulse rounded-full bg-[#F5A623]" />
        </div>
      </div>
    </section>
  );
}
