import { NextRequest, NextResponse } from "next/server";

type Locale = "tr" | "en";

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function asText(value: unknown, fallback = "-") {
  if (typeof value !== "string") return fallback;
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : fallback;
}

const emailCopy = {
  tr: {
    missing: "Eksik zorunlu alanlar",
    logLabel: "Demo talebi",
    subject: "Demo Talebi",
    heading: "Yeni Demo Talebi",
    labels: {
      name: "Ad Soyad",
      company: "Şirket",
      email: "E-posta",
      phone: "Telefon",
      organizationType: "Kurum Tipi",
      assetCount: "Yaklaşık Cihaz Sayısı",
      modules: "İlgilenilen Modüller",
      triedCe: "CE Denendi mi?",
      message: "Mesaj",
    },
    footer: "zafiyettarama.com.tr üzerinden gelen demo talebi",
    sendError: "E-posta gönderilemedi",
    serverError: "Sunucu hatası",
  },
  en: {
    missing: "Missing required fields",
    logLabel: "Demo request",
    subject: "Demo Request",
    heading: "New Demo Request",
    labels: {
      name: "Full Name",
      company: "Company",
      email: "Email",
      phone: "Phone",
      organizationType: "Organization Type",
      assetCount: "Approx. Asset Count",
      modules: "Interested Modules",
      triedCe: "Tried CE?",
      message: "Message",
    },
    footer: "Incoming demo request from zafiyettarama.com.tr",
    sendError: "Email could not be sent",
    serverError: "Server error",
  },
} as const;

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, company, email, phone, organizationType, assetCount, modules, triedCe, message, locale } = body;
    const lang: Locale = locale === "en" ? "en" : "tr";
    const copy = emailCopy[lang];

    if (!name || !company || !email) {
      return NextResponse.json({ error: copy.missing }, { status: 400 });
    }

    const resendApiKey = process.env.RESEND_API_KEY;
    const contactTo = process.env.CONTACT_TO_EMAIL ?? "satis@afnteknoloji.com";
    const resendFrom = process.env.RESEND_FROM_EMAIL ?? "AfnRiskScan <noreply@zafiyettarama.com.tr>";
    const makeWebhookUrl = process.env.MAKE_WEBHOOK_URL;

    const safeName = escapeHtml(asText(name, ""));
    const safeCompany = escapeHtml(asText(company, ""));
    const safeEmail = escapeHtml(asText(email, ""));
    const safePhone = escapeHtml(asText(phone));
    const safeOrganizationType = escapeHtml(asText(organizationType));
    const safeAssetCount = escapeHtml(asText(assetCount));
    const safeModules = escapeHtml(asText(modules));
    const safeTriedCe = escapeHtml(asText(triedCe));
    const safeMessage = escapeHtml(asText(message));
    const subject = `[AfnRiskScan] ${copy.subject} - ${safeCompany}`;
    const bodyText = [
      `${copy.heading}`,
      "",
      `${copy.labels.name}: ${safeName}`,
      `${copy.labels.company}: ${safeCompany}`,
      `${copy.labels.email}: ${safeEmail}`,
      `${copy.labels.phone}: ${safePhone}`,
      `${copy.labels.organizationType}: ${safeOrganizationType}`,
      `${copy.labels.assetCount}: ${safeAssetCount}`,
      `${copy.labels.modules}: ${safeModules}`,
      `${copy.labels.triedCe}: ${safeTriedCe}`,
      `${copy.labels.message}: ${safeMessage}`,
      "",
      copy.footer,
    ].join("\n");
    const bodyHtml = `
      <div style="font-family:Arial,sans-serif;max-width:680px;margin:0 auto;background:#ffffff;color:#111827;padding:28px;border:1px solid #e5e7eb;border-radius:10px;">
        <h2 style="color:#0369a1;margin:0 0 20px;font-size:22px;">${copy.heading}</h2>
        <table style="width:100%;border-collapse:collapse;font-size:14px;">
          <tr><td style="color:#0369a1;font-weight:700;padding:9px 12px 9px 0;width:180px;border-bottom:1px solid #eef2f7;">${copy.labels.name}</td><td style="color:#111827;padding:9px 0;border-bottom:1px solid #eef2f7;">${safeName}</td></tr>
          <tr><td style="color:#0369a1;font-weight:700;padding:9px 12px 9px 0;border-bottom:1px solid #eef2f7;">${copy.labels.company}</td><td style="color:#111827;padding:9px 0;border-bottom:1px solid #eef2f7;">${safeCompany}</td></tr>
          <tr><td style="color:#0369a1;font-weight:700;padding:9px 12px 9px 0;border-bottom:1px solid #eef2f7;">${copy.labels.email}</td><td style="padding:9px 0;border-bottom:1px solid #eef2f7;"><a href="mailto:${safeEmail}" style="color:#0369a1;">${safeEmail}</a></td></tr>
          <tr><td style="color:#0369a1;font-weight:700;padding:9px 12px 9px 0;border-bottom:1px solid #eef2f7;">${copy.labels.phone}</td><td style="color:#111827;padding:9px 0;border-bottom:1px solid #eef2f7;">${safePhone}</td></tr>
          <tr><td style="color:#0369a1;font-weight:700;padding:9px 12px 9px 0;border-bottom:1px solid #eef2f7;">${copy.labels.organizationType}</td><td style="color:#111827;padding:9px 0;border-bottom:1px solid #eef2f7;">${safeOrganizationType}</td></tr>
          <tr><td style="color:#0369a1;font-weight:700;padding:9px 12px 9px 0;border-bottom:1px solid #eef2f7;">${copy.labels.assetCount}</td><td style="color:#111827;padding:9px 0;border-bottom:1px solid #eef2f7;">${safeAssetCount}</td></tr>
          <tr><td style="color:#0369a1;font-weight:700;padding:9px 12px 9px 0;border-bottom:1px solid #eef2f7;">${copy.labels.modules}</td><td style="color:#111827;padding:9px 0;border-bottom:1px solid #eef2f7;">${safeModules}</td></tr>
          <tr><td style="color:#0369a1;font-weight:700;padding:9px 12px 9px 0;border-bottom:1px solid #eef2f7;">${copy.labels.triedCe}</td><td style="color:#111827;padding:9px 0;border-bottom:1px solid #eef2f7;">${safeTriedCe}</td></tr>
          <tr><td style="color:#0369a1;font-weight:700;padding:9px 12px 9px 0;vertical-align:top;">${copy.labels.message}</td><td style="color:#111827;padding:9px 0;white-space:pre-line;">${safeMessage}</td></tr>
        </table>
        <hr style="border:0;border-top:1px solid #e5e7eb;margin:22px 0;" />
        <p style="color:#6b7280;font-size:12px;margin:0;">${copy.footer}</p>
      </div>
    `;

    if (makeWebhookUrl) {
      const makeResponse = await fetch(makeWebhookUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          source: "risktarama.com.tr",
          locale: lang,
          to: contactTo,
          replyTo: safeEmail,
          subject,
          submittedAt: new Date().toISOString(),
          bodyText,
          bodyHtml,
          fields: {
            name: safeName,
            company: safeCompany,
            email: safeEmail,
            phone: safePhone,
            organizationType: safeOrganizationType,
            assetCount: safeAssetCount,
            modules: safeModules,
            triedCe: safeTriedCe,
            message: safeMessage,
          },
          text: bodyText,
          html: bodyHtml,
        }),
      });

      if (!makeResponse.ok) {
        const errorText = await makeResponse.text();
        console.error("Make webhook error:", errorText);
        return NextResponse.json({ error: copy.sendError }, { status: 500 });
      }

      return NextResponse.json({ ok: true });
    }

    if (!resendApiKey) {
      console.error("RESEND_API_KEY is missing; contact form email was not sent.", {
        name,
        company,
        email,
        phone,
        organizationType,
        assetCount,
        modules,
        triedCe,
        message,
        locale: lang,
        intendedRecipient: contactTo,
      });
      return NextResponse.json({ error: copy.sendError }, { status: 500 });
    }

    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: resendFrom,
        to: contactTo.split(",").map((item) => item.trim()).filter(Boolean),
        reply_to: safeEmail,
        subject,
        html: bodyHtml,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("Resend error:", errorText);
      return NextResponse.json({ error: copy.sendError }, { status: 500 });
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: emailCopy.tr.serverError }, { status: 500 });
  }
}
