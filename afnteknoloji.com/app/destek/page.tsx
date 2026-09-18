"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useState } from "react";
import { Send, CheckCircle, AlertCircle, Headphones, Clock, Shield } from "lucide-react";

const categories = [
  "Sunucu / Donanım",
  "Ağ / İnternet",
  "Yazılım / İşletim Sistemi",
  "E-posta / Microsoft 365",
  "Güvenlik / Firewall",
  "Yedekleme / Kurtarma",
  "Sanallaştırma",
  "Diğer",
];

const priorities = [
  { value: "low", label: "Düşük - Genel soru veya bilgi talebi", color: "text-green-400" },
  { value: "medium", label: "Orta - Çalışmayı etkiliyor ama geçici çözüm var", color: "text-yellow-400" },
  { value: "high", label: "Yüksek - Önemli bir sistem çalışmıyor", color: "text-orange-400" },
  { value: "critical", label: "Kritik - Tüm sistem veya kullanıcılar etkilendi", color: "text-red-400" },
];

export default function DestekPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    category: "",
    priority: "medium",
    subject: "",
    description: "",
  });
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("/api/destek", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        if (typeof window !== "undefined" && (window as any).dataLayer) {
          (window as any).dataLayer.push({ event: "contact_form_submit", form_type: "destek" });
        }
        setStatus("success");
        setForm({ name: "", email: "", phone: "", company: "", category: "", priority: "medium", subject: "", description: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <main className="min-h-screen bg-[#0A0E1A] text-white">
      <Header />

      <section className="px-4 pt-36 pb-16">
        <div className="mx-auto max-w-4xl text-center">
          <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#F5A623]/20 bg-[#F5A623]/10 px-4 py-2 text-sm font-semibold text-[#F5A623]">
            <Headphones className="h-4 w-4" /> 7/24 Teknik Destek
          </span>
          <h1 className="mb-4 text-4xl font-extrabold leading-tight md:text-5xl">
            Destek Talebi <span className="text-gradient">Oluşturun</span>
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-gray-400">Formu doldurun, ekibimiz en kısa sürede sizinle iletişime geçsin.</p>
        </div>
      </section>

      <section className="px-4 pb-12">
        <div className="mx-auto grid max-w-4xl gap-4 sm:grid-cols-3">
          {[
            { icon: AlertCircle, color: "text-red-400", label: "Kritik", val: "< 1 saat" },
            { icon: Clock, color: "text-orange-400", label: "Yüksek", val: "< 4 saat" },
            { icon: Shield, color: "text-green-400", label: "Orta / Düşük", val: "< 1 iş günü" },
          ].map((s) => (
            <div key={s.label} className="gradient-border flex items-center gap-3 rounded-xl p-4">
              <s.icon className={`h-6 w-6 flex-shrink-0 ${s.color}`} />
              <div>
                <div className="text-xs text-gray-400">{s.label} Öncelik</div>
                <div className="text-sm font-bold text-white">İlk yanıt {s.val}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="px-4 pb-24">
        <div className="mx-auto max-w-4xl">
          {status === "success" ? (
            <div className="gradient-border rounded-2xl p-12 text-center">
              <CheckCircle className="mx-auto mb-4 h-16 w-16 text-green-400" />
              <h2 className="mb-3 text-2xl font-bold text-white">Talebiniz Alındı</h2>
              <p className="mb-6 text-gray-400">Destek ekibimiz önceliğinize göre en kısa sürede sizinle iletişime geçecek.</p>
              <button onClick={() => setStatus("idle")} className="rounded-xl bg-[#F5A623] px-6 py-3 font-bold text-black transition-all hover:bg-[#e6951a]">
                Yeni Talep Oluştur
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="gradient-border space-y-6 rounded-2xl p-8">
              <div>
                <h2 className="mb-4 border-b border-white/10 pb-2 text-lg font-bold text-white">İletişim Bilgileri</h2>
                <div className="grid gap-4 sm:grid-cols-2">
                  {[
                    { name: "name", label: "Ad Soyad *", type: "text", required: true },
                    { name: "email", label: "E-posta *", type: "email", required: true },
                    { name: "phone", label: "Telefon", type: "tel", required: false },
                    { name: "company", label: "Firma Adı", type: "text", required: false },
                  ].map((f) => (
                    <div key={f.name}>
                      <label className="mb-1 block text-sm text-gray-400">{f.label}</label>
                      <input
                        type={f.type}
                        name={f.name}
                        value={(form as Record<string, string>)[f.name]}
                        onChange={handleChange}
                        required={f.required}
                        className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white transition-colors placeholder-gray-600 focus:border-[#F5A623]/50 focus:outline-none"
                      />
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="mb-4 border-b border-white/10 pb-2 text-lg font-bold text-white">Talep Detayları</h2>
                <div className="mb-4 grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-sm text-gray-400">Kategori *</label>
                    <select
                      name="category"
                      value={form.category}
                      onChange={handleChange}
                      required
                      className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white transition-colors focus:border-[#F5A623]/50 focus:outline-none"
                    >
                      <option value="" className="bg-[#0A0E1A]">
                        Seçiniz...
                      </option>
                      {categories.map((c) => (
                        <option key={c} value={c} className="bg-[#0A0E1A]">
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="mb-1 block text-sm text-gray-400">Öncelik *</label>
                    <select
                      name="priority"
                      value={form.priority}
                      onChange={handleChange}
                      required
                      className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white transition-colors focus:border-[#F5A623]/50 focus:outline-none"
                    >
                      {priorities.map((p) => (
                        <option key={p.value} value={p.value} className="bg-[#0A0E1A]">
                          {p.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                <div className="mb-4">
                  <label className="mb-1 block text-sm text-gray-400">Konu *</label>
                  <input
                    type="text"
                    name="subject"
                    value={form.subject}
                    onChange={handleChange}
                    required
                    placeholder="Sorunu kısaca özetleyin"
                    className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white transition-colors placeholder-gray-600 focus:border-[#F5A623]/50 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-sm text-gray-400">Açıklama *</label>
                  <textarea
                    name="description"
                    value={form.description}
                    onChange={handleChange}
                    required
                    rows={6}
                    placeholder="Sorunu detaylı açıklayın. Hata mesajları, etkilenen sistemler ve daha önce denenmiş çözümleri belirtin."
                    className="w-full resize-none rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white transition-colors placeholder-gray-600 focus:border-[#F5A623]/50 focus:outline-none"
                  />
                </div>
              </div>

              {status === "error" && (
                <div className="flex items-center gap-2 rounded-xl border border-red-400/20 bg-red-400/10 px-4 py-3 text-sm text-red-400">
                  <AlertCircle className="h-4 w-4 flex-shrink-0" />
                  Bir hata oluştu. Lütfen tekrar deneyin veya{" "}
                  <a href="tel:+902165725040" className="underline">
                    0216 572 50 40
                  </a>
                  {" "}numarasını arayın.
                </div>
              )}

              <button
                type="submit"
                disabled={status === "sending"}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#F5A623] px-8 py-4 font-bold text-black transition-all hover:bg-[#e6951a] disabled:cursor-not-allowed disabled:opacity-50"
              >
                {status === "sending" ? "Gönderiliyor..." : <><Send className="h-5 w-5" /> Destek Talebi Gönder</>}
              </button>
            </form>
          )}
        </div>
      </section>

      <Footer />
    </main>
  );
}
