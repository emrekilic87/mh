import { NextRequest, NextResponse } from "next/server";
import { isBotRequest, klookAffiliateUrl, klookSearchUrl } from "@/lib/affiliate";

// Affiliate tıklama yönlendirmesi: /go/klook?q=<arama>&s=<yazı slug'ı>
// İnsanlar Travelpayouts linkine, botlar affiliate'siz düz Klook aramasına gönderilir.
// Hedef her zaman Klook'tur (q sadece arama metni), bu yüzden açık yönlendirme (open redirect) olmaz.
export const dynamic = "force-dynamic";

const SLUG = /^[a-z0-9-]{1,100}$/;

function handle(request: NextRequest, isHead: boolean) {
  const query = request.nextUrl.searchParams.get("q")?.trim().slice(0, 120) ?? "";
  const rawSlug = request.nextUrl.searchParams.get("s") ?? "";
  const slug = SLUG.test(rawSlug) ? rawSlug : undefined;

  if (!query) return NextResponse.redirect(new URL("/", request.url), 302);

  // HEAD istekleri link kontrol araçlarından gelir; gerçek tık sayılmaz.
  const bot = isHead || isBotRequest(request.headers);
  const target = bot ? klookSearchUrl(query) : klookAffiliateUrl(query, slug);

  // Sunucu loglarında kendi tık istatistiğimiz (Travelpayouts paneliyle karşılaştırmak için).
  console.info(JSON.stringify({ event: "affiliate_click", program: "klook", q: query, s: slug ?? null, bot }));

  const response = NextResponse.redirect(target, 302);
  response.headers.set("Cache-Control", "no-store");
  response.headers.set("X-Robots-Tag", "noindex, nofollow");
  return response;
}

export function GET(request: NextRequest) {
  return handle(request, false);
}

export function HEAD(request: NextRequest) {
  return handle(request, true);
}
