import { NextRequest, NextResponse } from "next/server";
import { affiliateUrl, isAffiliateProgram, isBotRequest, plainSearchUrl } from "@/lib/affiliate";

// Affiliate tıklama yönlendirmesi: /go/<klook|tiqets>?q=<arama>&s=<yazı slug'ı>
// İnsanlar Travelpayouts linkine, botlar affiliate'siz düz aramaya gönderilir.
// Hedef her zaman programın kendi sitesidir (q sadece arama metni), bu yüzden açık yönlendirme (open redirect) olmaz.
export const dynamic = "force-dynamic";

type Context = { params: Promise<{ program: string }> };

const SLUG = /^[a-z0-9-]{1,100}$/;

async function handle(request: NextRequest, { params }: Context, isHead: boolean) {
  const { program } = await params;
  const query = request.nextUrl.searchParams.get("q")?.trim().slice(0, 120) ?? "";
  const rawSlug = request.nextUrl.searchParams.get("s") ?? "";
  const slug = SLUG.test(rawSlug) ? rawSlug : undefined;

  if (!isAffiliateProgram(program) || !query) return NextResponse.redirect(new URL("/", request.url), 302);

  // HEAD istekleri link kontrol araçlarından gelir; gerçek tık sayılmaz.
  const bot = isHead || isBotRequest(request.headers);
  const target = bot ? plainSearchUrl(program, query) : affiliateUrl(program, query, slug);

  // Sunucu loglarında kendi tık istatistiğimiz (Travelpayouts paneliyle karşılaştırmak için).
  console.info(JSON.stringify({ event: "affiliate_click", program, q: query, s: slug ?? null, bot }));

  const response = NextResponse.redirect(target, 302);
  response.headers.set("Cache-Control", "no-store");
  response.headers.set("X-Robots-Tag", "noindex, nofollow");
  return response;
}

export function GET(request: NextRequest, context: Context) {
  return handle(request, context, false);
}

export function HEAD(request: NextRequest, context: Context) {
  return handle(request, context, true);
}
