"use client";
import { useState, useEffect } from "react";
import { Mail, Eye, EyeOff, RefreshCw, Download, Users, UserCheck, UserMinus } from "lucide-react";

interface Subscriber {
  email: string;
  name?: string;
  subscribedAt: string;
}

function formatTR(iso: string) {
  return new Date(iso).toLocaleString("tr-TR", { day: "numeric", month: "long", year: "numeric", hour: "2-digit", minute: "2-digit" });
}

export default function AdminNewsletterPage() {
  const [apiKey, setApiKey] = useState("");
  const [showKey, setShowKey] = useState(false);
  const [loggedIn, setLoggedIn] = useState(false);
  const [loginError, setLoginError] = useState("");
  const [subscribers, setSubscribers] = useState<Subscriber[]>([]);
  const [unsubscribed, setUnsubscribed] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");

  const handleLogin = async () => {
    if (!apiKey.trim()) { setLoginError("API key boş olamaz."); return; }
    const res = await fetch(`/api/newsletter?action=list&key=${encodeURIComponent(apiKey)}`);
    if (res.ok) { setLoggedIn(true); } else { setLoginError("API key hatalı."); }
  };

  const load = async () => {
    setLoading(true);
    const res = await fetch(`/api/newsletter?action=list&key=${encodeURIComponent(apiKey)}`);
    if (res.ok) {
      const data = await res.json();
      setSubscribers(data.subscribers ?? []);
      setUnsubscribed(data.unsubscribed ?? []);
    }
    setLoading(false);
  };

  useEffect(() => { if (loggedIn) load(); }, [loggedIn]);

  const exportCSV = () => {
    const rows = [["E-posta", "Ad Soyad", "Abone Tarihi", "Durum"]];
    subscribers.forEach((s) => {
      const isActive = !unsubscribed.includes(s.email);
      rows.push([s.email, s.name ?? "", formatTR(s.subscribedAt), isActive ? "Aktif" : "İptal"]);
    });
    const csv = rows.map((r) => r.map((c) => `"${c}"`).join(",")).join("\n");
    const blob = new Blob(["﻿" + csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a"); a.href = url; a.download = "newsletter-aboneleri.csv"; a.click();
    URL.revokeObjectURL(url);
  };

  const filtered = subscribers.filter((s) =>
    s.email.includes(search.toLowerCase()) || (s.name ?? "").toLowerCase().includes(search.toLowerCase())
  );
  const activeCount = subscribers.filter((s) => !unsubscribed.includes(s.email)).length;

  if (!loggedIn) {
    return (
      <div className="min-h-screen bg-[#0A0E1A] flex items-center justify-center px-4">
        <div className="w-full max-w-sm bg-white/5 border border-white/10 rounded-2xl p-8">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-xl bg-[#F5A623]/10 flex items-center justify-center">
              <Mail className="w-5 h-5 text-[#F5A623]" />
            </div>
            <div>
              <h1 className="text-white font-bold text-lg">Newsletter Aboneleri</h1>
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
              placeholder="BLOG_API_KEY değeriniz"
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 pr-10 text-white text-sm focus:outline-none focus:border-[#F5A623]/50"
            />
            <button type="button" onClick={() => setShowKey(!showKey)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300">
              {showKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
          {loginError && <p className="text-red-400 text-sm mb-4">{loginError}</p>}
          <button onClick={handleLogin} className="w-full bg-[#F5A623] hover:bg-[#e6951a] text-black font-bold py-3 rounded-xl transition-colors">
            Giriş Yap
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0A0E1A] px-4 py-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#F5A623]/10 flex items-center justify-center">
              <Mail className="w-5 h-5 text-[#F5A623]" />
            </div>
            <div>
              <h1 className="text-white font-bold text-xl">Newsletter Aboneleri</h1>
              <p className="text-gray-500 text-xs">AFN Teknoloji</p>
            </div>
          </div>
          <div className="flex gap-2">
            <button onClick={exportCSV} className="flex items-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 text-gray-300 text-sm px-4 py-2 rounded-xl transition-colors">
              <Download className="w-4 h-4" />CSV İndir
            </button>
            <button onClick={load} disabled={loading} className="flex items-center gap-2 bg-[#F5A623]/10 hover:bg-[#F5A623]/20 border border-[#F5A623]/20 text-[#F5A623] text-sm px-4 py-2 rounded-xl transition-colors">
              <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />Yenile
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          {[
            { label: "Toplam Kayıt", value: subscribers.length, icon: Users, color: "text-blue-400" },
            { label: "Aktif Abone", value: activeCount, icon: UserCheck, color: "text-green-400" },
            { label: "İptal Eden", value: unsubscribed.length, icon: UserMinus, color: "text-red-400" },
          ].map((s) => (
            <div key={s.label} className="bg-white/5 border border-white/10 rounded-2xl p-5 text-center">
              <s.icon className={`w-6 h-6 mx-auto mb-2 ${s.color}`} />
              <div className={`text-2xl font-black ${s.color}`}>{s.value}</div>
              <div className="text-gray-500 text-xs mt-1">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Search */}
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="E-posta veya isim ara..."
          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm mb-4 focus:outline-none focus:border-[#F5A623]/50"
        />

        {/* Table */}
        <div className="bg-white/3 border border-white/8 rounded-2xl overflow-hidden">
          <div className="grid grid-cols-[1fr_auto_auto_auto] gap-4 px-6 py-3 border-b border-white/8 text-xs text-gray-500 font-semibold uppercase tracking-wider">
            <span>E-posta</span>
            <span>Ad Soyad</span>
            <span>Tarih</span>
            <span>Durum</span>
          </div>
          {loading ? (
            <div className="py-12 text-center text-gray-500">Yükleniyor...</div>
          ) : filtered.length === 0 ? (
            <div className="py-12 text-center text-gray-500">Abone bulunamadı.</div>
          ) : (
            filtered.map((s) => {
              const isActive = !unsubscribed.includes(s.email);
              return (
                <div key={s.email} className="grid grid-cols-[1fr_auto_auto_auto] gap-4 items-center px-6 py-4 border-b border-white/5 hover:bg-white/3 transition-colors">
                  <a href={`mailto:${s.email}`} className="text-sm text-[#F5A623] hover:underline truncate">{s.email}</a>
                  <span className="text-sm text-gray-300 text-right">{s.name ?? "—"}</span>
                  <span className="text-xs text-gray-500 text-right whitespace-nowrap">{formatTR(s.subscribedAt)}</span>
                  <span className={`text-xs px-2 py-1 rounded-full text-right ${isActive ? "bg-green-500/20 text-green-400" : "bg-red-500/20 text-red-400"}`}>
                    {isActive ? "Aktif" : "İptal"}
                  </span>
                </div>
              );
            })
          )}
        </div>
        <p className="text-center text-gray-600 text-xs mt-4">{filtered.length} / {subscribers.length} kayıt gösteriliyor</p>
      </div>
    </div>
  );
}
