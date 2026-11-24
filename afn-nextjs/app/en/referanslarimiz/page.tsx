import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ClipboardList, Globe, ShieldCheck, Timer, Wrench } from "lucide-react";

export const metadata = { title: "References | AFN Technology" };

const sectors = [
  { name: "Finance and Banking", count: "50+" },
  { name: "Healthcare", count: "40+" },
  { name: "Manufacturing and Industry", count: "80+" },
  { name: "Retail and E-Commerce", count: "60+" },
  { name: "Public Sector and Municipalities", count: "30+" },
  { name: "Education", count: "45+" },
  { name: "Logistics", count: "35+" },
  { name: "Services", count: "100+" },
];

const selectedCustomers = [
  { name: "Academic Hospital", website: "https://www.academichospital.com.tr" },
  { name: "ADA Shipyard", website: "https://www.ada-shipyard.com" },
  { name: "Adatech", website: "https://www.adatech.com.tr" },
  { name: "Akdeniz Entegre", website: "https://www.akdenizentegre.com.tr" },
  { name: "Alkim Petrokimya", website: "https://www.alkimpetrokimya.com" },
  { name: "Altur Automotive", website: "https://www.alturoto.com" },
  { name: "Anadolu Isuzu", website: "https://www.isuzu.com.tr" },
  { name: "ASELSAN Sivas", website: "https://www.aselsansivas.com" },
  { name: "Atlas Hospital", website: "https://www.atlashastanesi.com" },
  { name: "Aveks", website: "https://www.aveks.com" },
  { name: "AYTAV", website: "https://www.aytav.com.tr" },
  { name: "Bien Seramik", website: "https://www.bienseramik.com.tr" },
];

const caseStudies = [
  {
    title: "Disaster recovery deployment for a manufacturing company",
    challenge: "Reducing downtime risk and improving RTO targets",
    solution: "Veeam-based backup and secondary-site replication",
    result: "Recovery time reduced from hours to minutes",
  },
  {
    title: "Security architecture transformation in the finance sector",
    challenge: "Performance and visibility issues in firewall policies",
    solution: "Fortinet NGFW segmentation and centralized log management",
    result: "Security incidents became detectable much earlier",
  },
  {
    title: "Remote access standardization for a multi-site company",
    challenge: "Different VPN solutions and fragmented identity infrastructure",
    solution: "Centralized identity management and a secure remote access model",
    result: "User experience and operational control were consolidated",
  },
];

const processSteps = [
  { icon: ClipboardList, title: "Discovery", text: "Clarifying the current infrastructure, risks, and project goals" },
  { icon: Wrench, title: "Design and Implementation", text: "Architecture planning, deployment, migration, and documentation" },
  { icon: ShieldCheck, title: "Security and Compliance", text: "Policies, logging, backup, and operational controls" },
  { icon: Timer, title: "Sustainable Support", text: "SLA management, ticket operations, and continuous improvement" },
];

export default function EnglishReferences() {
  return (
    <main>
      <Header />
      <section className="min-h-screen bg-[#0A0E1A] pb-20 pt-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-16 text-center">
            <span className="text-sm font-semibold uppercase tracking-widest text-[#F5A623]">Our Customers</span>
            <h1 className="mt-3 mb-4 text-4xl font-extrabold text-white">References</h1>
            <p className="mx-auto max-w-3xl text-gray-400">
              With experience across 500+ enterprise customers, we build long-term partnerships in infrastructure,
              security, backup, and operational continuity.
            </p>
          </div>

          <div className="mb-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {sectors.map((sector) => (
              <div key={sector.name} className="gradient-border rounded-2xl p-6 text-center transition-all hover:border-[#F5A623]/40">
                <div className="mb-2 text-3xl font-black text-[#F5A623]">{sector.count}</div>
                <div className="text-sm font-medium text-gray-300">{sector.name}</div>
              </div>
            ))}
          </div>

          <div className="mb-16 rounded-3xl border border-white/10 bg-white/5 p-8 sm:p-10">
            <div className="mb-8 flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <h2 className="text-2xl font-bold text-white">Selected Customers</h2>
                <p className="mt-2 max-w-2xl text-sm text-gray-400">
                  We are sharing a curated subset of enterprise customers from our portfolio to represent different
                  sectors and project scopes.
                </p>
              </div>
              <div className="text-sm text-gray-500">Our full customer portfolio can be shared upon request.</div>
            </div>

            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {selectedCustomers.map((customer) => (
                <div key={customer.name} className="rounded-2xl border border-white/10 bg-[#0F1424] p-5">
                  <div className="mb-3 flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F5A623]/10">
                      <Globe className="h-5 w-5 text-[#F5A623]" />
                    </div>
                    <h3 className="text-base font-bold text-white">{customer.name}</h3>
                  </div>

                  <a
                    href={customer.website}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#F5A623] transition-colors hover:text-[#ffd08a]"
                  >
                    Visit website
                  </a>
                </div>
              ))}
            </div>
          </div>

          <div className="mb-16 grid gap-6 lg:grid-cols-3">
            {caseStudies.map((item) => (
              <div key={item.title} className="glass rounded-2xl border border-white/10 p-6">
                <h2 className="mb-3 text-lg font-bold text-white">{item.title}</h2>
                <p className="mb-2 text-sm text-gray-400">
                  <span className="font-semibold text-gray-300">Challenge:</span> {item.challenge}
                </p>
                <p className="mb-2 text-sm text-gray-400">
                  <span className="font-semibold text-gray-300">Solution:</span> {item.solution}
                </p>
                <p className="text-sm text-gray-400">
                  <span className="font-semibold text-gray-300">Result:</span> {item.result}
                </p>
                <div className="mt-4 text-xs text-gray-500">Some project details are intentionally summarized due to confidentiality.</div>
              </div>
            ))}
          </div>

          <div className="mb-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step) => (
              <div key={step.title} className="rounded-2xl border border-white/10 bg-white/5 p-6">
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-[#F5A623]/10">
                  <step.icon className="h-5 w-5 text-[#F5A623]" />
                </div>
                <h3 className="mb-2 text-base font-bold text-white">{step.title}</h3>
                <p className="text-sm text-gray-400">{step.text}</p>
              </div>
            ))}
          </div>

          <div className="glass rounded-2xl p-10 text-center">
            <h2 className="mb-3 text-2xl font-bold">Join our customer portfolio</h2>
            <p className="mx-auto mb-8 max-w-lg text-gray-400">
              Let&apos;s define your needs together and share a tailored roadmap and proposal for your organization.
            </p>
            <a
              href="/en/iletisim"
              className="inline-flex items-center gap-2 rounded-xl bg-[#F5A623] px-8 py-4 font-bold text-black transition-all hover:bg-[#e6951a]"
            >
              Contact us
            </a>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
