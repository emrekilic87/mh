// Travelpayouts hesap bilgileri (Kiwi widget'larındaki shmarker / trs ile aynı).
const TP_MARKER = "629078";
const TP_TRS = "414250";

// Klook programının Travelpayouts kimlikleri.
// Travelpayouts panelinde Klook → "Links" aracıyla üretilen bir linkteki p ve campaign_id ile aynı olmalı.
const KLOOK_PROGRAM_ID = "4110";
const KLOOK_CAMPAIGN_ID = "137";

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

// Affiliate'siz düz Klook arama URL'si (botlar buraya gönderilir).
export function klookSearchUrl(query: string): string {
  return `https://www.klook.com/en-US/search/result/?query=${encodeURIComponent(query)}`;
}

// Travelpayouts üzerinden giden affiliate Klook linki. Sadece /go/klook route'u kullanır.
export function klookAffiliateUrl(query: string, subId?: string): string {
  return travelpayoutsLink(klookSearchUrl(query), KLOOK_PROGRAM_ID, KLOOK_CAMPAIGN_ID, subId);
}

// Sayfalara konan link: kendi /go/klook endpoint'imiz. Bot filtresi orada yapılır
// (bkz. src/app/go/klook/route.ts), böylece Travelpayouts paneline bot tıkları düşmez.
export function klookSearchLink(query: string, subId?: string): string {
  const params = new URLSearchParams({ q: query });
  if (subId) params.set("s", subId);
  return `/go/klook?${params.toString()}`;
}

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
