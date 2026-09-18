import { NextRequest, NextResponse } from "next/server";
import { storeLead } from "@/lib/leads";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, email, phone, position, experience, linkedin, salary, location, message } = body;

    if (!name || !email || !phone || !position || !salary || !location) {
      return NextResponse.json({ error: "Zorunlu alanlar eksik" }, { status: 400 });
    }

    const lead = storeLead({
      type: "career",
      source: "afnteknoloji.com/kariyer",
      payload: {
        name,
        email,
        phone,
        position,
        experience: experience || "",
        linkedin: linkedin || "",
        salary,
        location,
        message: message || "",
      },
    });

    // Make.com kariyer webhook
    const webhookUrl = process.env.CAREER_WEBHOOK_URL;
    if (webhookUrl) {
      await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "career_application",
          name,
          email,
          phone,
          position,
          experience: experience || "-",
          linkedin: linkedin || "-",
          salary,
          location,
          message: message || "-",
          submittedAt: new Date().toISOString(),
        }),
      }).catch(() => {});
    }

    return NextResponse.json({ success: true, message: "Başvurunuz alındı" }, { status: 201 });
  } catch (err) {
    return NextResponse.json({ error: "Sunucu hatası", detail: String(err) }, { status: 500 });
  }
}
