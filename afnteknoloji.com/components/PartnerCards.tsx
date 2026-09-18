"use client";

import Image from "next/image";

const partners = [
  {
    name: "Fortinet",
    badge: "Solution Partner",
    color: "#EE3124",
    desc: "Firewall, VPN ve ağ güvenliği çözümlerinde Fortinet yetkili çözüm ortağı.",
    logo: "/logos/fortinet.svg",
    href: "/fortinet",
    logoClass: "h-7 w-auto max-w-[120px]",
  },
  {
    name: "Huawei",
    badge: "Elite Partner",
    color: "#CF0A2C",
    desc: "Cloud, hesaplama ve depolama çözümlerinde Huawei Elite iş ortağı.",
    logo: "/logos/huawei.svg",
    href: "/huawei",
    logoClass: "h-12 w-auto",
  },
  {
    name: "VMware",
    badge: "Enterprise Solution Partner",
    color: "#607078",
    desc: "Sanallaştırma ve bulut altyapısı çözümlerinde VMware Enterprise ortağı.",
    logo: "/logos/vmware.svg",
    href: "/vmware",
    logoClass: "h-10 w-auto",
  },
  {
    name: "Veeam",
    badge: "Silver Partner",
    color: "#007DB8",
    desc: "Veri yedekleme ve felaket kurtarma çözümlerinde Veeam Silver ortağı.",
    logo: "/logos/veeam.svg",
    href: "/veeam",
    logoClass: "h-10 w-auto",
  },
];

export default function PartnerCards() {
  return (
    <section id="ortaklar" className="bg-[#080C18] py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-16 text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-[#F5A623]">Yetkili İş Ortaklarımız</span>
          <h2 className="mt-3 mb-4 text-4xl font-extrabold">Dünya Markalarının Güvenilir Ortağı</h2>
          <p className="mx-auto max-w-xl text-gray-400">
            Lider teknoloji markaları ile kurduğumuz stratejik ortaklıklar sayesinde en güncel ve güvenilir çözümleri sunuyoruz.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {partners.map((p) => (
            <a
              key={p.name}
              href={p.href}
              className="group gradient-border relative block overflow-hidden rounded-2xl p-8 transition-all duration-300 hover:-translate-y-2 hover:border-[#F5A623]/50 hover:shadow-2xl hover:shadow-black/50"
            >
              <div
                className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                style={{ background: `radial-gradient(circle at 50% 0%, ${p.color}10, transparent 70%)` }}
              />
              <div className="relative">
                <div className="mb-5 flex h-16 items-center">
                  <div className="inline-flex items-center justify-center rounded-xl bg-white px-4 py-2">
                    <Image
                      src={p.logo}
                      alt={`${p.name} logo`}
                      width={160}
                      height={52}
                      className={`${p.logoClass} object-contain`}
                      unoptimized
                    />
                  </div>
                </div>
                <span
                  className="mb-4 inline-block rounded-full px-3 py-1 text-xs font-bold"
                  style={{ background: `${p.color}20`, color: p.color, border: `1px solid ${p.color}30` }}
                >
                  {p.badge}
                </span>
                <p className="text-sm leading-relaxed text-gray-400">{p.desc}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
