// Travelpayouts hesap bilgileri (Kiwi widget'larındaki shmarker / trs ile aynı).
const TP_MARKER = "629078";
const TP_TRS = "414250";

// Travelpayouts programları. id / campaignId, panelde o programın "Links" aracıyla üretilen
// bir tp.media linkindeki p ve campaign_id ile aynı olmalı. searchUrl affiliate'siz hedef URL'dir.
const PROGRAMS = {
  // Klook: turlar, günübirlik geziler, aktiviteler (Asya'da çok güçlü).
  klook: {
    id: "4110",
    campaignId: "137",
    searchUrl: (q: string) => `https://www.klook.com/en-US/search/result/?query=${encodeURIComponent(q)}`,
  },
  // Tiqets: müze / tarihi yer / attraction biletleri. Arama tek bir yerle eşleşirse
  // doğrudan o yerin bilet sayfasına gider (ör. Colosseum → /colosseum-tickets-l145769/).
  tiqets: {
    id: "2074",
    campaignId: "89",
    searchUrl: (q: string) => `https://www.tiqets.com/en/search?q=${encodeURIComponent(q)}`,
  },
} as const;

export type AffiliateProgram = keyof typeof PROGRAMS;

export function isAffiliateProgram(value: string): value is AffiliateProgram {
  return Object.hasOwn(PROGRAMS, value);
}

// Hedef URL'yi Travelpayouts yönlendirmesiyle sarar. subId, panelde hangi yazının kazandırdığını gösterir.
function travelpayoutsLink(url: string, programId: string, campaignId: string, subId?: string): string {
  const params = new URLSearchParams({
    marker: subId ? `${TP_MARKER}.${subId}` : TP_MARKER,
    trs: TP_TRS,
    p: programId,
    u: url,
    campaign_id: campaignId,
  });
  return `https://tp.media/r?${params.toString()}`;
}

// Affiliate'siz düz arama URL'si (botlar buraya gönderilir).
export function plainSearchUrl(program: AffiliateProgram, query: string): string {
  return PROGRAMS[program].searchUrl(query);
}

// Travelpayouts üzerinden giden affiliate linki. Sadece /go/[program] route'u kullanır.
export function affiliateUrl(program: AffiliateProgram, query: string, subId?: string): string {
  const { id, campaignId } = PROGRAMS[program];
  return travelpayoutsLink(plainSearchUrl(program, query), id, campaignId, subId);
}

// Sayfalara konan link: kendi /go/<program> endpoint'imiz. Bot filtresi orada yapılır
// (bkz. src/app/go/[program]/route.ts), böylece Travelpayouts paneline bot tıkları düşmez.
export function goLink(program: AffiliateProgram, query: string, subId?: string): string {
  const params = new URLSearchParams({ q: query });
  if (subId) params.set("s", subId);
  return `/go/${program}?${params.toString()}`;
}

// Tur / aktivite araması (Klook).
export const klookSearchLink = (query: string, subId?: string) => goLink("klook", query, subId);

// Tarihi yer / müze bileti (Tiqets).
export const tiqetsTicketLink = (query: string, subId?: string) => goLink("tiqets", query, subId);

// Bot / crawler / link önizleme user-agent'ları. Bunlar affiliate linkine gönderilmez.
const BOT_UA =
  /bot|crawl|spider|slurp|scrap|preview|fetch|scan|monitor|headless|lighthouse|pagespeed|python|curl|wget|httpclient|okhttp|axios|node-fetch|undici|go-http|java\/|libwww|ruby|php|facebookexternalhit|meta-external|whatsapp|telegram|discord|slack|skype|embedly|ahrefs|semrush|mj12|dataforseo|bytespider|petalbot|yandex|baidu|gptbot|chatgpt|oai-search|claude|anthropic|perplexity|amazonbot|applebot|ccbot|duckassist|mistral|google-extended|googleother/i;

export function isBotRequest(headers: Headers): boolean {
  const ua = headers.get("user-agent") ?? "";
  if (ua.length < 20 || BOT_UA.test(ua)) return true;
  // Tarayıcının önceden yüklemesi (prefetch/prerender) gerçek tık değildir.
  const purpose = `${headers.get("sec-purpose") ?? ""} ${headers.get("purpose") ?? ""}`.toLowerCase();
  return purpose.includes("prefetch") || purpose.includes("prerender");
}

// Affiliate linkleri için Google'ın istediği rel değeri.
export const AFFILIATE_REL = "sponsored nofollow noopener noreferrer";
