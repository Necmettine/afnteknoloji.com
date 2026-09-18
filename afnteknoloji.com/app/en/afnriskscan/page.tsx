import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {
  ShieldCheck, Radar, FileText, Activity, Brain, Network,
  AlertTriangle, Cpu, Lock, BarChart3, Wrench, FileCode2,
  Eye, ServerCog, Cloud, KeyRound, CheckCircle, Award, Zap,
  Building2, Target, GitBranch, Scale, Github
} from "lucide-react";

const heroStats = [
  { value: "68+", label: "Security Control Points" },
  { value: "32+", label: "Audit Modules" },
  { value: "8",   label: "Threat Actor Profiles" },
  { value: "15+", label: "Industry Benchmarks" },
];

const coreFeatures = [
  { icon: Radar, title: "WAN + LAN + DMZ Comprehensive Scan", desc: "WAN IPs auto-discovered via FortiGate; internal, external and DMZ scanned in one pass. Both the externally visible surface and internal vulnerabilities in a single report." },
  { icon: Brain, title: "AI-Powered Executive Report", desc: "OpenAI / Anthropic / Gemini integration converts findings into executive summary, action plan, and GDPR / ISO 27001 compliance analysis." },
  { icon: Target, title: "Threat Actor Attribution (MITRE ATT&CK)", desc: "Findings mapped to TTPs of 8+ ransomware/APT groups: Conti, LockBit 3.0, BlackCat/ALPHV, FIN7, Volt Typhoon, Lazarus. 'This environment matches Conti's attack pattern by %X.'" },
  { icon: BarChart3, title: "Industry Benchmark Comparison", desc: "Positioning against Critical/High/Total finding averages for 15+ Turkish SMB sectors: finance, healthcare, manufacturing, education, government, retail, IT." },
  { icon: Wrench, title: "Automated PowerShell Fix Scripts", desc: "Ready-to-run .ps1 fix scripts for 12+ findings: PrintNightmare, SMB1, WDigest, LM Hash, LDAP Signing, TLS 1.0, Office Macro, KRBTGT rotate." },
  { icon: AlertTriangle, title: "Ransomware Readiness Score", desc: "Combines backup isolation, KRBTGT rotation, MFA, EDR presence, SMB1 status and more into a single ransomware readiness score." },
];

const auditModules = [
  { icon: ServerCog, title: "Active Directory & Kerberoasting", desc: "DCSync, KRBTGT age, AS-REP roastable, Unconstrained Delegation, Stale Admin, Ghost Devices, password policy audit." },
  { icon: Network, title: "Switch & Mikrotik (SSH/SNMP)", desc: "Cisco, Zyxel, HPE/Aruba, Mikrotik firmware/CVE, default credentials, VLAN, STP, port-security and logging audit." },
  { icon: ShieldCheck, title: "FortiGate / Sophos / Firewall API", desc: "FortiGate REST API audit: policy, NAT, SSL-VPN, IPS, web filter, certificate and admin profile. WAN IPs captured for DMZ scanning." },
  { icon: Cloud, title: "ESXi / vCenter / Veeam", desc: "ESXi version, OpenSLP, lockdown mode, Veeam backup job status, immutability and repository isolation audit (incl. CVE-2021-21974)." },
  { icon: Building2, title: "Microsoft 365 (Graph API)", desc: "Conditional Access, MFA enforcement, Legacy Auth, Global Admin count, Secure Score, mailbox audit, and risk-based sign-in policy review." },
  { icon: Eye, title: "Web Pentest & Sensitive File Discovery", desc: "Detection of .git/HEAD, .env, web.config, backup.zip; soft-404 baseline protection against false positives; SQLi/XSS/CORS probing." },
  { icon: Cpu, title: "Device Fingerprinting", desc: "Identifies HPE iLO, Dell iDRAC, Synology DSM, QNAP QTS, IP cameras, printers, and switches by model + firmware level; misclassifications eliminated." },
  { icon: Lock, title: "Hyper-V / VMware / Backup Isolation", desc: "Virtualization host configuration, snapshot/backup network isolation, immutability and LSASS protection audit." },
];

const reportingFeatures = [
  { icon: FileText, title: "Executive PDF", desc: "Color-coded priority table, heatmap, MITRE ATT&CK mapping, industry comparison, and 30/60/90-day action plan." },
  { icon: FileCode2, title: "PowerShell .ps1 Auto-Fix", desc: "Customer-specific PowerShell remediation script auto-generated after each scan." },
  { icon: GitBranch, title: "CSV / HTML / JSON Export", desc: "Machine-readable formats for SIEM, SOAR, and ticketing systems." },
  { icon: Scale, title: "GDPR / ISO 27001 / NIST CSF / CIS", desc: "Each finding mapped to relevant control items; evidence set for compliance audits." },
];

const flow = [
  { step: "01", title: "Environment Profile", desc: "Company, industry, employee count, critical assets and domain information collected." },
  { step: "02", title: "Automated Discovery", desc: "All network devices, FortiGate WAN IPs, AD, M365, ESXi, Veeam discovered in one click." },
  { step: "03", title: "Authenticated Audit", desc: "32+ modules and 68+ control points run via WMI / LDAP / SSH / REST APIs." },
  { step: "04", title: "AI Analysis + Report", desc: "Findings converted via AI into executive report, MITRE mapping, and action plan." },
  { step: "05", title: "Automated Remediation", desc: "PowerShell auto-fix script generated; environment hardened in hours." },
];

export default function AfnRiskScanPageEN() {
  return (
    <main className="min-h-screen bg-[#0A0E1A]">
      <Header />

      <section className="relative overflow-hidden px-4 pt-32 pb-20">
        <div className="absolute inset-0 bg-gradient-to-br from-[#F5A623]/10 via-transparent to-[#007DB8]/10" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(245,166,35,0.08),transparent_40%)]" />
        <div className="relative z-10 mx-auto max-w-6xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#F5A623]/30 bg-[#F5A623]/10 px-4 py-2 text-sm font-medium text-[#F5A623]">
            <Zap className="h-4 w-4" />
            AFN RiskScan — Turkish-Made Cyber Risk Platform
          </div>
          <h1 className="mb-6 text-4xl font-black leading-tight text-white md:text-6xl">
            One-Click <span className="text-[#F5A623]">Cyber Risk</span> Assessment
          </h1>
          <p className="mx-auto max-w-3xl text-xl leading-relaxed text-gray-400">
            <strong className="text-white">AFN RiskScan</strong>, developed by AFN Teknoloji, scans your enterprise network from both inside and outside in hours;
            produces an AI-powered Turkish executive report, MITRE ATT&amp;CK threat actor mapping, and ready-to-run PowerShell remediation scripts.
          </p>

          <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
            <a href="/en/iletisim" className="rounded-xl bg-[#F5A623] px-8 py-4 font-bold text-black transition-all hover:bg-[#e6951a] hover:shadow-lg hover:shadow-[#F5A623]/30">
              Request Demo
            </a>
            <a href="https://github.com/Afn-Teknoloji/AfnRiskScan-CE" target="_blank" rel="noopener noreferrer" className="rounded-xl border border-white/20 px-8 py-4 font-semibold text-white transition-all hover:bg-white/5 inline-flex items-center justify-center gap-2">
              <Github className="h-5 w-5" />
              Free CE on GitHub
            </a>
          </div>

          <div className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-4">
            {heroStats.map((s) => (
              <div key={s.label} className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur">
                <div className="text-3xl font-black text-[#F5A623] md:text-4xl">{s.value}</div>
                <div className="mt-1 text-xs text-gray-400 md:text-sm">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* VIDEO HERO — Detailed Demo */}
      <section className="px-4 pb-12">
        <div className="mx-auto max-w-5xl">
          <div className="mb-6 text-center">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#F5A623]/30 bg-[#F5A623]/10 px-3 py-1 text-xs font-medium text-[#F5A623]">
              🎬 SEE IT IN 5 MINUTES
            </div>
            <h2 className="text-2xl font-bold text-white md:text-3xl">AFN RiskScan — Detailed Demo</h2>
            <p className="mt-2 text-sm text-gray-400">Watch a step-by-step walkthrough of how it works and what it detects.</p>
          </div>
          <div className="relative overflow-hidden rounded-2xl border border-[#F5A623]/20 shadow-2xl shadow-[#F5A623]/10" style={{paddingBottom: "56.25%"}}>
            <iframe
              className="absolute inset-0 h-full w-full"
              src="https://www.youtube.com/embed/oXSYNmbhAX0?rel=0"
              title="AFN RiskScan — Detailed Demo"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>
        </div>
      </section>

      <section id="features" className="px-4 py-16">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#F5A623]/20 bg-[#F5A623]/5 px-3 py-1 text-xs font-medium text-[#F5A623]">
              <Activity className="h-3 w-3" /> Core Capabilities
            </div>
            <h2 className="mb-3 text-3xl font-bold text-white md:text-4xl">How are we different from classic scanners?</h2>
            <p className="mx-auto max-w-2xl text-gray-400">An <strong className="text-white">integrated</strong> platform that not only lists CVEs, but maps threats to real actors, benchmarks against industry, and generates remediation scripts.</p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {coreFeatures.map((f) => (
              <div key={f.title} className="group rounded-2xl border border-white/8 bg-white/3 p-6 transition-all hover:-translate-y-1 hover:border-[#F5A623]/40 hover:bg-white/5">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#F5A623]/15 transition-colors group-hover:bg-[#F5A623]/25">
                  <f.icon className="h-6 w-6 text-[#F5A623]" />
                </div>
                <h3 className="mb-2 font-bold text-white">{f.title}</h3>
                <p className="text-sm leading-relaxed text-gray-400">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-16">
        <div className="mx-auto max-w-6xl">
          <div className="rounded-3xl border border-red-500/20 bg-gradient-to-br from-red-500/10 via-transparent to-[#F5A623]/10 p-8 md:p-12">
            <div className="grid items-center gap-10 md:grid-cols-2">
              <div>
                <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-red-500/30 bg-red-500/10 px-3 py-1 text-xs font-medium text-red-400">
                  <Target className="h-3 w-3" /> NEW — Threat Actor Attribution
                </div>
                <h2 className="mb-4 text-3xl font-bold text-white">Which ransomware group targets you?</h2>
                <p className="mb-6 leading-relaxed text-gray-300">
                  AFN RiskScan maps findings via MITRE ATT&amp;CK to the tactics, techniques, and procedures (TTPs) of <strong className="text-white">8+ known ransomware and APT groups</strong>. You see, as a percentage, how closely your environment matches each group's attack pattern.
                </p>
                <ul className="space-y-2 text-sm text-gray-300">
                  {["Conti / Wizard Spider (G0102)","LockBit 3.0 (G1015)","BlackCat / ALPHV (G1068)","FIN7 / Carbanak (G0046)","Volt Typhoon (G1017)","Lazarus Group (G0032)","EsxiArgs","DeadBolt (QNAP NAS)"].map(a => (
                    <li key={a} className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-red-400" />{a}</li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl border border-white/10 bg-[#0D1220] p-6 font-mono text-sm">
                <div className="mb-3 flex items-center gap-2 text-xs text-gray-500">
                  <span className="h-2.5 w-2.5 rounded-full bg-red-500" />
                  <span className="h-2.5 w-2.5 rounded-full bg-yellow-500" />
                  <span className="h-2.5 w-2.5 rounded-full bg-green-500" />
                  <span className="ml-2">threat_actor_match.json</span>
                </div>
                <pre className="overflow-x-auto text-xs leading-relaxed text-gray-300">{`{
  "actor":  "LockBit 3.0",
  "mitre":  "G1015",
  "match":  78,
  "hits":   [
    "FortiGate SSL VPN",
    "RDP Exposed",
    "Stale Admin",
    "PsExec",
    "Backup Veeam"
  ],
  "verdict": "🚨 High match"
}`}</pre>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 py-16">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <h2 className="mb-3 text-3xl font-bold text-white md:text-4xl">32+ Audit Modules</h2>
            <p className="mx-auto max-w-2xl text-gray-400">From network hardware to cloud services, Active Directory to web applications — every layer covered.</p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {auditModules.map((m) => (
              <div key={m.title} className="rounded-2xl border border-white/8 bg-white/3 p-6 transition-colors hover:border-[#007DB8]/40">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#007DB8]/15">
                  <m.icon className="h-6 w-6 text-[#007DB8]" />
                </div>
                <h3 className="mb-2 text-sm font-bold text-white">{m.title}</h3>
                <p className="text-xs leading-relaxed text-gray-400">{m.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-16">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <h2 className="mb-3 text-3xl font-bold text-white md:text-4xl">5-Step Risk Assessment</h2>
            <p className="text-gray-400">The entire process completes in half a day at the customer site.</p>
          </div>
          <div className="grid gap-4 md:grid-cols-5">
            {flow.map((f) => (
              <div key={f.step} className="rounded-2xl border border-white/8 bg-gradient-to-b from-white/5 to-transparent p-5">
                <div className="mb-3 text-3xl font-black text-[#F5A623]">{f.step}</div>
                <h3 className="mb-2 text-sm font-bold text-white">{f.title}</h3>
                <p className="text-xs leading-relaxed text-gray-400">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-16">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <h2 className="mb-3 text-3xl font-bold text-white md:text-4xl">Reporting &amp; Outputs</h2>
            <p className="text-gray-400">Not just a vulnerability list — board-ready, actionable outputs.</p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {reportingFeatures.map((r) => (
              <div key={r.title} className="rounded-2xl border border-white/8 bg-white/3 p-6 transition-colors hover:border-[#F5A623]/40">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#F5A623]/15">
                  <r.icon className="h-6 w-6 text-[#F5A623]" />
                </div>
                <h3 className="mb-2 text-sm font-bold text-white">{r.title}</h3>
                <p className="text-xs leading-relaxed text-gray-400">{r.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-12">
        <div className="mx-auto max-w-5xl">
          <div className="rounded-2xl border border-white/10 bg-white/3 p-8">
            <div className="mb-6 text-center">
              <h3 className="text-xl font-bold text-white">Compliance Frameworks</h3>
              <p className="mt-2 text-sm text-gray-400">Each finding is mapped to relevant control items.</p>
            </div>
            <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
              {["GDPR / KVKK","ISO 27001","NIST CSF","CIS Controls v8"].map(c => (
                <div key={c} className="flex items-center justify-center gap-2 rounded-xl border border-[#F5A623]/20 bg-[#F5A623]/5 px-4 py-3 text-center">
                  <Award className="h-4 w-4 text-[#F5A623]" />
                  <span className="text-sm font-bold text-white">{c}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Open Source CE callout */}
      <section className="px-4 py-12">
        <div className="mx-auto max-w-5xl rounded-3xl border border-white/10 bg-gradient-to-r from-[#0D1220] to-[#1a1f2e] p-8 md:p-12">
          <div className="grid items-center gap-8 md:grid-cols-[1fr_auto]">
            <div>
              <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-green-500/30 bg-green-500/10 px-3 py-1 text-xs font-medium text-green-400">
                <Github className="h-3 w-3" /> Open Source — MIT Licensed
              </div>
              <h2 className="mb-3 text-2xl font-bold text-white">AFN RiskScan Community Edition</h2>
              <p className="text-gray-400">
                Free, single-file PowerShell scanner: network discovery, port scanning, 8 Windows security checks, bilingual HTML/CSV reports.
                Inspect, modify, share — no installation, runs with one line.
              </p>
            </div>
            <div className="flex flex-col gap-3">
              <a href="https://github.com/Afn-Teknoloji/AfnRiskScan-CE" target="_blank" rel="noopener noreferrer" className="rounded-xl bg-white px-6 py-3 font-bold text-black transition-all hover:bg-gray-200 inline-flex items-center justify-center gap-2">
                <Github className="h-5 w-5" />
                Star on GitHub
              </a>
              <a href="https://github.com/Afn-Teknoloji/AfnRiskScan-CE/releases/latest" target="_blank" rel="noopener noreferrer" className="rounded-xl border border-white/20 px-6 py-3 font-semibold text-white text-center hover:bg-white/5">
                Download v1.0.0
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 py-20">
        <div className="mx-auto max-w-3xl rounded-3xl border border-[#F5A623]/20 bg-gradient-to-r from-[#F5A623]/10 to-[#007DB8]/10 p-12 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#F5A623]/30 bg-[#F5A623]/10 px-3 py-1 text-xs font-medium text-[#F5A623]">
            <KeyRound className="h-3 w-3" /> Free Demo Scan
          </div>
          <h2 className="mb-4 text-3xl font-black text-white md:text-4xl">See hidden risks in your environment in one day</h2>
          <p className="mb-8 text-gray-400">Have AFN Teknoloji experts run a custom pilot scan of your organization. Delivered with AI-powered executive report and remediation plan.</p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a href="/en/iletisim" className="rounded-xl bg-[#F5A623] px-10 py-4 text-lg font-bold text-black transition-all hover:bg-[#e6951a] hover:shadow-lg hover:shadow-[#F5A623]/30">
              Request Pilot Scan
            </a>
            <a href="/destek" className="rounded-xl border border-white/20 px-10 py-4 text-lg font-semibold text-white transition-all hover:bg-white/5">
              More Information
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
