import { NextResponse } from "next/server";

/**
 * /tag/* — hacklenmiş WordPress döneminden kalan etiket adresleri (ör. /tag/mostbet-uz kumar
 * spam'i) hâlâ arama indekslerinde duruyor. 404 "belki geri gelir" demek; 410 Gone "kalıcı olarak
 * kaldırıldı" demek ve indeksten temizlenmesini hızlandırır. Bu sitede etiket sayfası hiç yok.
 */
export const dynamic = "force-static";

export function GET() {
  return new NextResponse(null, { status: 410 });
}
