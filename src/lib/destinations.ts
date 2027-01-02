import { posts } from "@/lib/posts";
import { AFFILIATE_REL, klookSearchLink, tiqetsTicketLink } from "@/lib/affiliate";

type Post = (typeof posts)[number];

// Her destinasyonun ülke anahtarı. Ülke yazısı varsa slug'ı `discover-${ülke}` olur.
export const countryBySlug: Record<string, string> = {
  "discover-japan": "japan",
  "discover-tokyo": "japan",
  "discover-mexico": "mexico",
  "discover-puerto-vallarta": "mexico",
  "discover-tulum": "mexico",
  "discover-cancun": "mexico",
  "discover-playa-del-carmen": "mexico",
  "discover-france": "france",
  "discover-paris": "france",
  "discover-saint-tropez": "france",
  "discover-south-korea": "south-korea",
  "discover-gyeongju": "south-korea",
  "discover-seoul": "south-korea",
  "discover-tanzania": "tanzania",
  "discover-zanzibar": "tanzania",
  "discover-new-zealand": "new-zealand",
  "discover-auckland": "new-zealand",
  "discover-chile": "chile",
  "discover-valparaiso": "chile",
  "discover-portugal": "portugal",
  "discover-faro": "portugal",
  "discover-porto": "portugal",
  "discover-argentina": "argentina",
  "discover-mendoza": "argentina",
  "discover-australia": "australia",
  "discover-sydney": "australia",
  "discover-brazil": "brazil",
  "discover-rio-de-janeiro": "brazil",
  "discover-italy": "italy",
  "discover-rome": "italy",
  "discover-capri": "italy",
  "discover-como": "italy",
  "discover-peru": "peru",
  "discover-lima": "peru",
  "discover-spain": "spain",
  "discover-barcelona": "spain",
  "discover-malaga": "spain",
  "discover-sevilla": "spain",
  "discover-valencia": "spain",
  "discover-madrid": "spain",
  "discover-ibiza": "spain",
  "discover-ecuador": "ecuador",
  "discover-guayaquil": "ecuador",
  "discover-galapagos": "ecuador",
  "discover-indonesia": "indonesia",
  "discover-bali": "indonesia",
  "discover-canggu": "indonesia",
  "discover-croatia": "croatia",
  "discover-hvar": "croatia",
  "discover-split": "croatia",
  "discover-montenegro": "montenegro",
  "discover-kotor": "montenegro",
  "discover-thailand": "thailand",
  "discover-phuket": "thailand",
  "discover-turkiye": "turkiye",
  "discover-istanbul": "turkiye",
  "discover-antalya": "turkiye",
  "discover-fethiye": "turkiye",
  "discover-dalyan": "turkiye",
  "discover-ireland": "ireland",
  "discover-dublin": "ireland",
  "discover-kilkenny": "ireland",
  "discover-vienna": "austria",
  "discover-hallstatt": "austria",
  "discover-bergen": "norway",
  "discover-flam": "norway",
  "discover-kuala-lumpur": "malaysia",
  "discover-penang": "malaysia",
  "discover-miami": "usa",
  "discover-los-angeles": "usa",
  "discover-havana": "cuba",
  "discover-luxembourg": "luxembourg",
  "discover-singapore": "singapore",
  "discover-ho-chi-minh-city": "vietnam",
  "discover-athens": "greece",
  "discover-mumbai": "india",
  "discover-london": "uk",
  "discover-stockholm": "sweden",
  "discover-brugge": "belgium",
  "discover-prague": "czechia",
  "discover-ella": "sri-lanka",
  "discover-shenzhen": "china",
  "discover-hamburg": "germany",
  "discover-krakow": "poland",
  "discover-cape-town": "south-africa",
  "discover-boracay": "philippines",
  "discover-tbilisi": "georgia",
  "discover-montevideo": "uruguay",
  "discover-bahamas": "bahamas",
  "discover-st-petersburg": "russia",
  "discover-curacao": "curacao",
  "discover-kathmandu": "nepal",
  "discover-rabat": "morocco",
  "discover-marrakech": "morocco",
  "discover-helsinki": "finland",
  "discover-baku": "azerbaijan",
  "discover-zagreb": "croatia",
  "discover-tashkent": "uzbekistan",
  "discover-blue-lagoon": "iceland",
  "discover-tibet": "china",
  "discover-belgrade": "serbia",
  "discover-lanzhou": "china",
  "discover-carthage": "tunisia",
  "discover-monte-carlo": "monaco",
  "discover-laos": "laos",
  "discover-palawan": "philippines",
  "discover-yokohama": "japan",
  "discover-dakar": "senegal",
  "discover-chefchaouen": "morocco",
  "discover-samarkand": "uzbekistan",
  "discover-matera": "italy",
  "discover-ushuaia": "argentina",
  "discover-hoi-an": "vietnam",
  "discover-cartagena": "colombia",
  "discover-luang-prabang": "laos",
  "discover-valletta": "malta",
  "discover-mardin": "turkiye",
  "discover-tromso": "norway",
  "discover-kyoto": "japan",
  "discover-quebec-city": "canada",
  "discover-cusco": "peru",
  "discover-cairo": "egypt",
  "discover-edinburgh": "uk",
  "discover-budapest": "hungary",
  "discover-jaipur": "india",
  "discover-queenstown": "new-zealand",
  "discover-buenos-aires": "argentina",
  "discover-nairobi": "kenya",
  "discover-ljubljana": "slovenia",
  "discover-hanoi": "vietnam",
  "discover-luxor": "egypt",
  "discover-salvador": "brazil",
  "discover-melbourne": "australia",
  "discover-lisbon": "portugal",
  "discover-siem-reap": "cambodia",
  "discover-dubrovnik": "croatia",
  "discover-oaxaca": "mexico",
  "discover-fes": "morocco",
  "discover-chiang-mai": "thailand",
  "discover-muscat": "oman",
  "discover-vancouver": "canada",
  "discover-kigali": "rwanda",
  "discover-victoria-falls": "zimbabwe",
};

const continentByCountry: Record<string, string> = {
  japan: "asia", "south-korea": "asia", indonesia: "asia", thailand: "asia", malaysia: "asia",
  singapore: "asia", vietnam: "asia", india: "asia", "sri-lanka": "asia", china: "asia",
  philippines: "asia", nepal: "asia", uzbekistan: "asia", laos: "asia", cambodia: "asia",
  oman: "asia",
  france: "europe", portugal: "europe", italy: "europe", spain: "europe", croatia: "europe",
  montenegro: "europe", turkiye: "europe", ireland: "europe", austria: "europe", norway: "europe",
  luxembourg: "europe", greece: "europe", uk: "europe", sweden: "europe", belgium: "europe",
  czechia: "europe", germany: "europe", poland: "europe", georgia: "europe", russia: "europe",
  finland: "europe", azerbaijan: "europe", iceland: "europe", serbia: "europe", monaco: "europe",
  malta: "europe", hungary: "europe", slovenia: "europe",
  mexico: "north-america", usa: "north-america", cuba: "north-america", bahamas: "north-america",
  curacao: "north-america", canada: "north-america",
  chile: "south-america", argentina: "south-america", brazil: "south-america", peru: "south-america",
  ecuador: "south-america", uruguay: "south-america", colombia: "south-america",
  tanzania: "africa", "south-africa": "africa", morocco: "africa", tunisia: "africa",
  senegal: "africa", egypt: "africa", kenya: "africa", rwanda: "africa", zimbabwe: "africa",
  "new-zealand": "oceania", australia: "oceania",
};

// Yazı içinde başlıktan farklı geçen isimler
const aliasesBySlug: Record<string, string[]> = {
  "discover-saint-tropez": ["Saint-Tropez", "Saint Tropez"],
  "discover-valparaiso": ["Valparaiso"],
  "discover-galapagos": ["Galapagos"],
  "discover-curacao": ["Curacao"],
  "discover-sevilla": ["Seville"],
  "discover-brugge": ["Bruges"],
  "discover-flam": ["Flam"],
  "discover-krakow": ["Krakow"],
  "discover-malaga": ["Malaga"],
  "discover-cancun": ["Cancun"],
  "discover-turkiye": ["Turkiye"],
  "discover-monte-carlo": ["Monte-Carlo"],
  "discover-fes": ["Fez"],
};

const getCountry = (slug: string) => countryBySlug[slug];

// Ülke eşlemesi olmayan yazılar (ör. AirHelp incelemesi) destinasyon rehberi değildir.
export const isDestinationPost = (post: Post) => Boolean(getCountry(post.slug));

export function getCountryPost(post: Post): Post | undefined {
  const country = getCountry(post.slug);
  if (!country || post.slug === `discover-${country}`) return undefined;
  return posts.find((p) => p.slug === `discover-${country}`);
}

// Önce aynı ülkedeki yazılar (ülke yazısı başta), sonra aynı kıtadan en yeni yazılar
export function getRelatedPosts(post: Post, limit = 6): Post[] {
  const country = getCountry(post.slug);
  const continent = country ? continentByCountry[country] : undefined;
  const newestFirst = [...posts].reverse().filter((p) => p.slug !== post.slug);

  const sameCountry = newestFirst
    .filter((p) => country && getCountry(p.slug) === country)
    .sort((a, b) => Number(b.slug === `discover-${country}`) - Number(a.slug === `discover-${country}`));
  const sameContinent = newestFirst.filter(
    (p) => continent && getCountry(p.slug) !== country && continentByCountry[getCountry(p.slug)] === continent
  );
  const fallback = newestFirst.filter((p) => getCountry(p.slug));

  return [...new Set([...sameCountry, ...sameContinent, ...fallback])].slice(0, limit);
}

const escapeRegExp = (value: string) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const mapsUrl = (query: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;

// Tarihi yer bileti için program seçimi. Tiqets Asya'da zayıf (çoğu yer listelenmiyor),
// Klook ise Asya'da en güçlü program olduğu için oradaki yazılarda Klook kullanılır.
function ticketLink(post: Post, placeName: string) {
  if (post.region === "Asia") {
    return { href: klookSearchLink(placeName, post.slug), program: "Klook", label: "tickets and tours", text: "Tickets &amp; Tours" };
  }
  return { href: tiqetsTicketLink(placeName, post.slug), program: "Tiqets", label: "tickets", text: "Tickets" };
}

// "Popular Areas" ve "Historical Places" başlıklı listelerdeki her yer adının yanına Google Maps linki ekler.
// Tarihi yerlere ayrıca bilet linki eklenir: Asya'da Klook, diğer bölgelerde Tiqets (bkz. ticketLink).
function addPlaceLinks(post: Post, html: string): string {
  return html.replace(/(<h2>[^<]*?(Popular Areas|Historical(?: and Natural)? Places)[^<]*<\/h2>\s*<ul>)([\s\S]*?)(<\/ul>)/g, (_, open, section, items, close) =>
    open +
    items.replace(/(<li>\s*<strong>)([^<]+)(<\/strong>)/g, (_: string, before: string, name: string, after: string) => {
      const place = name.replace(/:\s*$/, "").replace(/&amp;/g, "&").trim();
      // "Fushimi Inari Shrine (Kyoto)" → bilet araması için "Fushimi Inari Shrine"
      const placeName = place.replace(/\s*\([^)]*\)\s*$/, "");
      const links = [
        `<a href="${mapsUrl(`${place}, ${post.title}`)}" target="_blank" rel="noopener noreferrer" class="map-link" aria-label="${place} on Google Maps">📍 Map</a>`,
      ];
      if (section.startsWith("Historical")) {
        const ticket = ticketLink(post, placeName);
        links.push(
          `<a href="${ticket.href}" target="_blank" rel="${AFFILIATE_REL}" class="map-link" aria-label="${placeName} ${ticket.label} on ${ticket.program}">🎟️ ${ticket.text}</a>`
        );
      }
      return `${before}${name} (${links.join(" · ")})${after}`;
    }) +
    close
  );
}

export function renderPostContent(post: Post): string {
  return addInternalLinks(post, addPlaceLinks(post, post.content));
}

// İçeriği, arasına affiliate kutusu konabilecek iki parçaya böler.
// Tercihen tarihi yerler bölümünden önce (bilet/tur ile en alakalı yer), yoksa ortadaki h2'den önce bölünür.
export function splitPostContent(html: string): [string, string] {
  const headings = [...html.matchAll(/<h2>/g)].map((m) => m.index!);
  if (headings.length < 2) return [html, ""];
  const historical = html.search(/<h2>[^<]*?Historical/);
  const at = historical > 0 ? historical : headings[Math.floor(headings.length / 2)];
  return [html.slice(0, at), html.slice(at)];
}

// Aynı ülkedeki diğer destinasyonların içerikteki ilk geçişini linke çevirir.
// Başlıklar (h1-h6), mevcut linkler ve HTML etiketlerinin içi atlanır.
function addInternalLinks(post: Post, html: string): string {
  const country = getCountry(post.slug);
  if (!country) return html;

  const targets = posts
    .filter((p) => p.slug !== post.slug && getCountry(p.slug) === country)
    .map((p) => ({
      href: `/blog/${p.slug}`,
      pattern: new RegExp(
        `(?<![\\p{L}\\p{N}])(${[p.title, ...(aliasesBySlug[p.slug] ?? [])].map(escapeRegExp).join("|")})(?![\\p{L}\\p{N}])`,
        "u"
      ),
      linked: false,
    }));

  let skipDepth = 0;
  return html
    .split(/(<[^>]+>)/)
    .map((part) => {
      if (part.startsWith("<")) {
        if (/^<(h[1-6]|a)[\s>]/i.test(part)) skipDepth++;
        else if (/^<\/(h[1-6]|a)>/i.test(part)) skipDepth = Math.max(0, skipDepth - 1);
        return part;
      }
      if (skipDepth > 0) return part;

      let text = part;
      for (const target of targets) {
        if (target.linked || !target.pattern.test(text)) continue;
        text = text.replace(target.pattern, `<a href="${target.href}">$1</a>`);
        target.linked = true;
      }
      return text;
    })
    .join("");
}
