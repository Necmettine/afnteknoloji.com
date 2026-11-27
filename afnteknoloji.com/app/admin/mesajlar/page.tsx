"use client";
import { useState, useEffect } from "react";
import { Trash2, LogOut, Eye, EyeOff, Mail, Phone, Building2, MessageSquare, Shield, RefreshCw, FileText, ChevronDown, ChevronUp, Briefcase } from "lucide-react";

type Lead = {
  id: string;
  type: "contact" | "support" | "career";
  source: string;
  createdAt: string;
  payload: Record<string, string>;
};

function formatTR(iso: string) {
  return new Date(iso).toLocaleString("tr-TR", { day: "numeric", month: "long", year: "numeric", hour: "2-digit", minute: "2-digit" });
}

const typeLabel: Record<string, { label: string; color: string }> = {
  contact: { label: "İletişim", color: "bg-blue-500/20 text-blue-400" },
  support: { label: "Destek", color: "bg-orange-500/20 text-orange-400" },
  career: { label: "Kariyer", color: "bg-green-500/20 text-green-400" },
};

const priorityLabel: Record<string, { label: string; color: string }> = {
  low: { label: "Düşük", color: "text-green-400" },
  medium: { label: "Orta", color: "text-yellow-400" },
  high: { label: "Yüksek", color: "text-orange-400" },
  critical: { label: "Kritik", color: "text-red-400" },
};

export default function AdminMesajlarPage() {
  const [apiKey, setApiKey] = useState("");
  const [showKey, setShowKey] = useState(false);
  const [loggedIn, setLoggedIn] = useState(false);
  const [loginError, setLoginError] = useState("");

  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(false);
  const [filter, setFilter] = useState<"all" | "contact" | "support" | "career">("all");
  const [expanded, setExpanded] = useState<string | null>(null);

  // Yapıştırmada başta/sonda kalan boşluk anahtarı bozmasın
  const temizAnahtar = () => apiKey.trim();

  const handleLogin = async () => {
    if (!temizAnahtar()) { setLoginError("API key boş olamaz."); return; }
    const res = await fetch("/api/leads", { headers: { "x-api-key": temizAnahtar() } });
    if (res.ok) { setLoggedIn(true); } else { setLoginError("API key hatalı."); }
  };

  const load = async () => {
    setLoading(true);
    const res = await fetch("/api/leads", { headers: { "x-api-key": temizAnahtar() } });
    if (res.ok) {
      // Uç nokta düz dizi döner; eski {leads:[...]} biçimi de kabul edilir
      const veri = await res.json();
      setLeads(Array.isArray(veri) ? veri : (veri?.leads ?? []));
    }
    setLoading(false);
  };

  useEffect(() => { if (loggedIn) load(); }, [loggedIn]);

  const deleteLead = async (id: string) => {
    await fetch(`/api/leads?id=${id}`, { method: "DELETE", headers: { "x-api-key": temizAnahtar() } });
    setLeads((prev) => prev.filter((l) => l.id !== id));
  };

  const filtered = leads.filter((l) => filter === "all" || l.type === filter);

  if (!loggedIn) {
    return (
      <div className="min-h-screen bg-[#0A0E1A] flex items-center justify-center px-4">
        <div className="w-full max-w-sm bg-white/5 border border-white/10 rounded-2xl p-8">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-xl bg-[#F5A623]/10 flex items-center justify-center">
              <MessageSquare className="w-5 h-5 text-[#F5A623]" />
            </div>
            <div>
              <h1 className="text-white font-bold text-lg">Mesaj Yönetimi</h1>
              <p className="text-gray-500 text-xs">AFN Teknoloji Admin</p>
            </div>
          </div>
          <label className="block text-sm text-gray-400 mb-2">API Key</label>
          <div className="relative mb-4">
            <input
              type={showKey ? "text" : "password"}
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleLogin()}
              placeholder="ADMIN_KEY değeriniz"
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 pr-10 text-white text-sm focus:outline-none focus:border-[#F5A623]/50"
            />
            <button type="button" onClick={() => setShowKey(!showKey)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300">
              {showKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
          {loginError && <p className="text-red-400 text-sm mb-4">{loginError}</p>}
          <button onClick={handleLogin} className="w-full py-3 bg-[#F5A623] text-black font-bold rounded-xl hover:bg-[#e6951a] transition-colors">
            Giriş Yap
          </button>
          <div className="mt-4 pt-4 border-t border-white/10 flex gap-3">
            <a href="/admin/blog" className="flex-1 py-2 text-center text-sm text-gray-400 hover:text-[#F5A623] flex items-center justify-center gap-1">
              <FileText className="w-3 h-3" /> Blog Admin
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0A0E1A] text-white">
      {/* HEADER */}
      <div className="border-b border-white/10 bg-[#0d1221] px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-[#F5A623]/10 flex items-center justify-center">
            <MessageSquare className="w-4 h-4 text-[#F5A623]" />
          </div>
          <span className="font-bold">Gelen Mesajlar</span>
          <span className="text-gray-500 text-sm">({leads.length} toplam)</span>
        </div>
        <div className="flex items-center gap-4">
          <a href="/admin/blog" className="text-sm text-gray-400 hover:text-[#F5A623] flex items-center gap-1">
            <FileText className="w-4 h-4" /> Blog
          </a>
          <button onClick={load} disabled={loading} className="text-sm text-gray-400 hover:text-[#F5A623] flex items-center gap-1">
            <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} /> Yenile
          </button>
          <button onClick={() => { setLoggedIn(false); setApiKey(""); }} className="flex items-center gap-1 text-sm text-gray-500 hover:text-red-400">
            <LogOut className="w-4 h-4" /> Çıkış
          </button>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* FİLTRE */}
        <div className="flex gap-2 mb-6 flex-wrap">
          {([
            { key: "all", label: `Tümü (${leads.length})` },
            { key: "contact", label: `İletişim (${leads.filter(l => l.type === "contact").length})` },
            { key: "support", label: `Destek (${leads.filter(l => l.type === "support").length})` },
            { key: "career", label: `Kariyer (${leads.filter(l => l.type === "career").length})` },
          ] as const).map((f) => (
            <button
              key={f.key}
              onClick={() => setFilter(f.key)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${filter === f.key ? "bg-[#F5A623] text-black" : "bg-white/5 text-gray-400 hover:bg-white/10"}`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* MESAJLAR */}
        {loading ? (
          <div className="text-gray-500 text-sm py-8 text-center">Yükleniyor...</div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-16">
            <MessageSquare className="w-12 h-12 text-gray-700 mx-auto mb-4" />
            <p className="text-gray-500">Henüz mesaj yok.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {filtered.map((lead) => {
              const p = lead.payload;
              const t = typeLabel[lead.type] ?? { label: lead.type, color: "bg-gray-500/20 text-gray-400" };
              const isOpen = expanded === lead.id;
              return (
                <div key={lead.id} className="bg-white/3 border border-white/8 rounded-xl overflow-hidden">
                  {/* ÖZET SATIRI */}
                  <div
                    className="px-5 py-4 flex items-center gap-4 cursor-pointer hover:bg-white/5 transition-colors"
                    onClick={() => setExpanded(isOpen ? null : lead.id)}
                  >
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1 flex-wrap">
                        <span className={`text-xs px-2 py-0.5 rounded-md font-medium ${t.color}`}>{t.label}</span>
                        {p.priority && (
                          <span className={`text-xs font-medium ${priorityLabel[p.priority]?.color ?? "text-gray-400"}`}>
                            ● {priorityLabel[p.priority]?.label ?? p.priority}
                          </span>
                        )}
                        <span className="text-xs text-gray-500">{formatTR(lead.createdAt)}</span>
                      </div>
                      <div className="flex items-center gap-3 flex-wrap">
                        <span className="text-white font-medium text-sm">{p.name}</span>
                        <span className="text-gray-500 text-xs flex items-center gap-1">
                          <Mail className="w-3 h-3" /> {p.email}
                        </span>
                        {p.company && (
                          <span className="text-gray-500 text-xs flex items-center gap-1">
                            <Building2 className="w-3 h-3" /> {p.company}
                          </span>
                        )}
                      </div>
                      {(p.subject || p.message) && (
                        <p className="text-gray-500 text-xs mt-1 truncate">{p.subject || p.message}</p>
                      )}
                    </div>
                    <div className="flex items-center gap-2">
                      {isOpen ? <ChevronUp className="w-4 h-4 text-gray-500" /> : <ChevronDown className="w-4 h-4 text-gray-500" />}
                      <button
                        onClick={(e) => { e.stopPropagation(); deleteLead(lead.id); }}
                        className="text-gray-600 hover:text-red-400 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* DETAY */}
                  {isOpen && (
                    <div className="px-5 py-4 border-t border-white/8 bg-white/2 space-y-3 text-sm">
                      <div className="grid grid-cols-2 gap-3">
                        {p.phone && (
                          <div>
                            <span className="text-gray-500 text-xs flex items-center gap-1 mb-0.5"><Phone className="w-3 h-3" /> Telefon</span>
                            <a href={`tel:${p.phone}`} className="text-white hover:text-[#F5A623]">{p.phone}</a>
                          </div>
                        )}
                        {p.category && (
                          <div>
                            <span className="text-gray-500 text-xs flex items-center gap-1 mb-0.5"><Shield className="w-3 h-3" /> Kategori</span>
                            <span className="text-white">{p.category}</span>
                          </div>
                        )}
                        {p.position && (
                          <div>
                            <span className="text-gray-500 text-xs flex items-center gap-1 mb-0.5"><Briefcase className="w-3 h-3" /> Pozisyon</span>
                            <span className="text-white">{p.position}</span>
                          </div>
                        )}
                        {p.experience && (
                          <div>
                            <span className="text-gray-500 text-xs mb-0.5 block">Deneyim</span>
                            <span className="text-white">{p.experience} yıl</span>
                          </div>
                        )}
                        {p.location && (
                          <div>
                            <span className="text-gray-500 text-xs mb-0.5 block">İkamet</span>
                            <span className="text-white">{p.location}</span>
                          </div>
                        )}
                        {p.salary && (
                          <div>
                            <span className="text-gray-500 text-xs mb-0.5 block">Maaş Beklentisi</span>
                            <span className="text-green-400 font-medium">{p.salary}</span>
                          </div>
                        )}
                      </div>
                      {p.linkedin && (
                        <div>
                          <span className="text-gray-500 text-xs mb-0.5 block">LinkedIn</span>
                          <a href={p.linkedin} target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:underline text-xs">{p.linkedin}</a>
                        </div>
                      )}
                      {p.subject && (
                        <div>
                          <span className="text-gray-500 text-xs mb-0.5 block">Konu</span>
                          <span className="text-white">{p.subject}</span>
                        </div>
                      )}
                      {(p.message || p.description) && (
                        <div>
                          <span className="text-gray-500 text-xs mb-0.5 block">Mesaj</span>
                          <p className="text-gray-300 leading-relaxed whitespace-pre-wrap">{p.message || p.description}</p>
                        </div>
                      )}
                      <div className="pt-2">
                        <a
                          href={`mailto:${p.email}?subject=Re: ${encodeURIComponent(p.subject || "Mesajınız")}`}
                          className="inline-flex items-center gap-2 px-4 py-2 bg-[#F5A623] text-black font-medium rounded-lg text-xs hover:bg-[#e6951a] transition-colors"
                        >
                          <Mail className="w-3 h-3" /> E-posta ile Yanıtla
                        </a>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
