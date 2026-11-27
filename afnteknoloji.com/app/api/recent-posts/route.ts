import { NextRequest, NextResponse } from "next/server";
import { getAllPosts } from "@/lib/blog";
import { anahtarDogrula, basarisizDenemeFreni } from "@/lib/api-auth";

// GET /api/recent-posts?limit=3&key=...
export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);

  const key = searchParams.get("key");
  const yetki = anahtarDogrula(key, process.env.BLOG_API_KEY);
  if (yetki === "yapilandirilmamis") {
    // 28.11.2026: eskiden burada `?? "afn2024"` vardi; BLOG_API_KEY tanimsizsa
    // uc nokta sabit bir varsayilan parolayla ACILIYORDU. Artik KAPALI dusuyor.
    return NextResponse.json({ error: "Uç nokta yapılandırılmamış." }, { status: 503 });
  }
  if (yetki !== "ok") {
    if (await basarisizDenemeFreni(req, "recent-posts")) {
      return NextResponse.json({ error: "Çok fazla deneme." }, { status: 429 });
    }
    return NextResponse.json({ error: "Yetkisiz erişim." }, { status: 401 });
  }

  const limit = Math.min(parseInt(searchParams.get("limit") ?? "3", 10), 10);

  const allPosts = await getAllPosts();

  // En yeni N yazıyı döndür (içerik hariç, sadece meta)
  const posts = allPosts.slice(0, limit).map((p) => ({
    slug: p.slug,
    title: p.title,
    excerpt: p.excerpt,
    category: p.category,
    date: p.date,
    url: `https://afnteknoloji.com/blog/${p.slug}`,
  }));

  return NextResponse.json({ success: true, posts, total: allPosts.length });
}
