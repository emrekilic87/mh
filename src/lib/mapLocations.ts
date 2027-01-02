import { posts } from "@/lib/posts";
import { countryBySlug } from "@/lib/destinations";

// Harita sayfası (/map) için veri.
// Her destinasyon yazısının harita noktası: [boylam, enlem]
const coordinatesBySlug: Record<string, [number, number]> = {
  "discover-japan": [138.25, 36.2],
  "discover-tokyo": [139.69, 35.69],
  "discover-mexico": [-102.55, 23.63],
  "discover-paris": [2.35, 48.86],
  "discover-puerto-vallarta": [-105.23, 20.65],
  "discover-france": [2.21, 46.23],
  "discover-south-korea": [127.77, 35.91],
  "discover-gyeongju": [129.22, 35.86],
  "discover-tanzania": [34.89, -6.37],
  "discover-zanzibar": [39.2, -6.16],
  "discover-new-zealand": [174.89, -40.9],
  "discover-auckland": [174.76, -36.85],
  "discover-chile": [-71.54, -35.68],
  "discover-valparaiso": [-71.62, -33.05],
  "discover-portugal": [-8.22, 39.4],
  "discover-faro": [-7.93, 37.02],
  "discover-argentina": [-63.62, -38.42],
  "discover-mendoza": [-68.83, -32.89],
  "discover-australia": [133.78, -25.27],
  "discover-brazil": [-51.93, -14.24],
  "discover-rio-de-janeiro": [-43.17, -22.91],
  "discover-italy": [12.57, 41.87],
  "discover-rome": [12.5, 41.9],
  "discover-peru": [-75.02, -9.19],
  "discover-spain": [-3.75, 40.46],
  "discover-barcelona": [2.17, 41.39],
  "discover-ecuador": [-78.18, -1.83],
  "discover-guayaquil": [-79.89, -2.17],
  "discover-indonesia": [113.92, -0.79],
  "discover-bali": [115.19, -8.41],
  "discover-croatia": [15.2, 45.1],
  "discover-hvar": [16.44, 43.17],
  "discover-montenegro": [19.37, 42.71],
  "discover-kotor": [18.77, 42.42],
  "discover-tulum": [-87.47, 20.21],
  "discover-sydney": [151.21, -33.87],
  "discover-thailand": [100.99, 15.87],
  "discover-phuket": [98.39, 7.88],
  "discover-miami": [-80.19, 25.76],
  "discover-havana": [-82.37, 23.11],
  "discover-vienna": [16.37, 48.21],
  "discover-istanbul": [28.98, 41.01],
  "discover-antalya": [30.71, 36.9],
  "discover-turkiye": [35.24, 38.96],
  "discover-dublin": [-6.26, 53.35],
  "discover-ireland": [-8.24, 53.41],
  "discover-luxembourg": [6.13, 49.61],
  "discover-singapore": [103.82, 1.35],
  "discover-ho-chi-minh-city": [106.63, 10.82],
  "discover-athens": [23.73, 37.98],
  "discover-split": [16.44, 43.51],
  "discover-cancun": [-86.85, 21.16],
  "discover-playa-del-carmen": [-87.08, 20.63],
  "discover-kuala-lumpur": [101.69, 3.14],
  "discover-mumbai": [72.88, 19.08],
  "discover-london": [-0.13, 51.51],
  "discover-stockholm": [18.07, 59.33],
  "discover-brugge": [3.22, 51.21],
  "discover-bergen": [5.32, 60.39],
  "discover-flam": [7.11, 60.86],
  "discover-malaga": [-4.42, 36.72],
  "discover-prague": [14.44, 50.08],
  "discover-ella": [81.05, 6.87],
  "discover-shenzhen": [114.06, 22.54],
  "discover-kilkenny": [-7.25, 52.65],
  "discover-hamburg": [9.99, 53.55],
  "discover-canggu": [115.14, -8.65],
  "discover-sevilla": [-5.98, 37.39],
  "discover-valencia": [-0.38, 39.47],
  "discover-krakow": [19.94, 50.06],
  "discover-cape-town": [18.42, -33.92],
  "discover-boracay": [121.92, 11.97],
  "discover-tbilisi": [44.79, 41.72],
  "discover-montevideo": [-56.16, -34.9],
  "discover-bahamas": [-77.4, 25.03],
  "discover-lima": [-77.04, -12.05],
  "discover-fethiye": [29.12, 36.62],
  "discover-st-petersburg": [30.34, 59.93],
  "discover-capri": [14.24, 40.55],
  "discover-curacao": [-68.99, 12.17],
  "discover-kathmandu": [85.32, 27.72],
  "discover-madrid": [-3.7, 40.42],
  "discover-rabat": [-6.84, 34.02],
  "discover-helsinki": [24.94, 60.17],
  "discover-hallstatt": [13.65, 47.56],
  "discover-saint-tropez": [6.64, 43.27],
  "discover-como": [9.09, 45.81],
  "discover-porto": [-8.61, 41.15],
  "discover-galapagos": [-90.97, -0.95],
  "discover-seoul": [126.98, 37.57],
  "discover-penang": [100.33, 5.41],
  "discover-baku": [49.87, 40.41],
  "discover-zagreb": [15.98, 45.81],
  "discover-tashkent": [69.24, 41.3],
  "discover-blue-lagoon": [-22.45, 63.88],
  "discover-tibet": [91.13, 29.65],
  "discover-dalyan": [28.64, 36.83],
  "discover-marrakech": [-7.99, 31.63],
  "discover-los-angeles": [-118.24, 34.05],
  "discover-ibiza": [1.43, 38.91],
  "discover-belgrade": [20.45, 44.79],
  "discover-lanzhou": [103.83, 36.06],
  "discover-carthage": [10.33, 36.85],
  "discover-monte-carlo": [7.42, 43.74],
  "discover-laos": [102.5, 19.86],
  "discover-palawan": [118.74, 9.84],
  "discover-yokohama": [139.64, 35.44],
  "discover-dakar": [-17.47, 14.72],
  "discover-chefchaouen": [-5.26, 35.17],
  "discover-samarkand": [66.96, 39.65],
  "discover-matera": [16.6, 40.67],
  "discover-ushuaia": [-68.3, -54.8],
  "discover-hoi-an": [108.34, 15.88],
  "discover-cartagena": [-75.48, 10.39],
  "discover-luang-prabang": [102.13, 19.89],
  "discover-valletta": [14.51, 35.9],
  "discover-mardin": [40.74, 37.31],
  "discover-tromso": [18.96, 69.65],
  "discover-kyoto": [135.77, 35.01],
  "discover-quebec-city": [-71.21, 46.81],
  "discover-cusco": [-71.97, -13.53],
  "discover-cairo": [31.24, 30.04],
  "discover-edinburgh": [-3.19, 55.95],
  "discover-budapest": [19.04, 47.5],
  "discover-jaipur": [75.79, 26.91],
  "discover-queenstown": [168.66, -45.03],
  "discover-buenos-aires": [-58.38, -34.6],
  "discover-nairobi": [36.82, -1.29],
  "discover-ljubljana": [14.51, 46.06],
  "discover-hanoi": [105.83, 21.03],
  "discover-luxor": [32.64, 25.69],
  "discover-salvador": [-38.5, -12.97],
  "discover-melbourne": [144.96, -37.81],
  "discover-lisbon": [-9.14, 38.72],
  "discover-siem-reap": [103.86, 13.36],
  "discover-dubrovnik": [18.09, 42.65],
  "discover-oaxaca": [-96.73, 17.07],
  "discover-fes": [-5.0, 34.03],
  "discover-chiang-mai": [98.99, 18.79],
  "discover-muscat": [58.41, 23.59],
  "discover-vancouver": [-123.12, 49.28],
  "discover-kigali": [30.06, -1.94],
  "discover-victoria-falls": [25.83, -17.93],
};

// destinations.ts'deki ülke anahtarı → world-atlas'taki ISO 3166-1 sayısal kodu
const isoByCountry: Record<string, string> = {
  japan: "392", mexico: "484", france: "250", "south-korea": "410", tanzania: "834",
  "new-zealand": "554", chile: "152", portugal: "620", argentina: "032", australia: "036",
  brazil: "076", italy: "380", peru: "604", spain: "724", ecuador: "218", indonesia: "360",
  croatia: "191", montenegro: "499", thailand: "764", turkiye: "792", ireland: "372",
  austria: "040", norway: "578", malaysia: "458", usa: "840", cuba: "192", luxembourg: "442",
  singapore: "702", vietnam: "704", greece: "300", india: "356", uk: "826", sweden: "752",
  belgium: "056", czechia: "203", "sri-lanka": "144", china: "156", germany: "276",
  poland: "616", "south-africa": "710", philippines: "608", georgia: "268", uruguay: "858",
  bahamas: "044", russia: "643", curacao: "531", nepal: "524", morocco: "504", finland: "246",
  azerbaijan: "031", uzbekistan: "860", iceland: "352", serbia: "688", tunisia: "788",
  monaco: "492", laos: "418", senegal: "686", colombia: "170", malta: "470", canada: "124",
  egypt: "818", hungary: "348", kenya: "404", slovenia: "705", cambodia: "116",
  oman: "512", rwanda: "646", zimbabwe: "716",
};

export type MapPlace = {
  slug: string;
  title: string;
  coordinates: [number, number];
  isCountry: boolean;
};

export type MapCountry = {
  iso: string;
  // Ülke rehberi varsa ülke şekli o yazıya linklenir
  slug?: string;
  title?: string;
};

export const mapPlaces: MapPlace[] = posts.flatMap((post) => {
  const coordinates = coordinatesBySlug[post.slug];
  const country = countryBySlug[post.slug];
  if (!coordinates || !country) return [];
  return [{ slug: post.slug, title: post.title, coordinates, isCountry: post.slug === `discover-${country}` }];
});

// Yazısı olan her ülke; ülke rehberi olanlar tıklanabilir
export const mapCountries: MapCountry[] = [...new Set(Object.values(countryBySlug))].flatMap((country) => {
  const iso = isoByCountry[country];
  if (!iso) return [];
  const countryPost = posts.find((p) => p.slug === `discover-${country}`);
  return [{ iso, slug: countryPost?.slug, title: countryPost?.title }];
});
