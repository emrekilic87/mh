import type { Metadata } from "next";
import Link from "next/link";
import { geoNaturalEarth1, geoPath } from "d3-geo";
import { feature } from "topojson-client";
import type { FeatureCollection, Geometry } from "geojson";
import type { Topology, GeometryCollection } from "topojson-specification";
import world from "world-atlas/countries-110m.json";
import { posts, REGIONS } from "@/lib/posts";
import { mapCountries, mapPlaces } from "@/lib/mapLocations";
import ZoomableMap, { type MapDot } from "@/components/zoomableMap";

export const metadata: Metadata = {
  title: "Travel Map",
  description: "Explore every Multi Hats travel guide on an interactive world map. Click a country or a city to open its guide.",
  alternates: {
    canonical: "/map",
    languages: { en: "/map", "x-default": "/map" },
  },
  openGraph: {
    title: "Travel Map",
    description: "Explore every Multi Hats travel guide on an interactive world map.",
    url: "/map",
    type: "website",
  },
};

const WIDTH = 960;
const HEIGHT = 500;

const topology = world as unknown as Topology<{ countries: GeometryCollection }>;
const countries = (feature(topology, topology.objects.countries) as FeatureCollection<Geometry, { name: string }>)
  .features.filter((f) => f.id !== "010"); // Antarktika

const projection = geoNaturalEarth1().fitExtent([[8, 8], [WIDTH - 8, HEIGHT - 8]], { type: "FeatureCollection", features: countries });
const toPath = geoPath(projection).digits(1);

const countryByIso = new Map(mapCountries.map((c) => [c.iso, c]));
const isoOnMap = new Set(countries.map((f) => String(f.id)));
const isoByCountrySlug = new Map(mapCountries.filter((c) => c.slug).map((c) => [c.slug!, c.iso]));

// Ülke rehberleri ülke şekliyle gösterilir; şekli haritada olmayan küçük ülkeler (ör. Singapur) nokta olarak kalır
const dots: MapDot[] = mapPlaces
  .filter((p) => !p.isCountry || !isoOnMap.has(isoByCountrySlug.get(p.slug) ?? ""))
  .map((p) => {
    const [x, y] = projection(p.coordinates) ?? [0, 0];
    return { slug: p.slug, title: p.title, x: Math.round(x * 10) / 10, y: Math.round(y * 10) / 10 };
  });

const mappedSlugs = new Set(mapPlaces.map((p) => p.slug));
const postsByRegion = REGIONS.map((region) => ({
  region,
  posts: posts
    .filter((p) => p.region === region && mappedSlugs.has(p.slug))
    .sort((a, b) => a.title.localeCompare(b.title)),
})).filter((g) => g.posts.length > 0);

export default function MapPage() {
  return (
    <div className="max-w-6xl mx-auto p-4">
      <h1 className="text-3xl md:text-4xl font-bold mb-2 text-center">Travel Map</h1>
      <p className="text-center text-gray-600 dark:text-gray-300 mb-6">
        {mappedSlugs.size} travel guides around the world. Zoom in, then click a highlighted country or a dot to read the guide.
      </p>

      <div className="rounded-lg border border-gray-300 dark:border-gray-600 bg-sky-50 dark:bg-slate-900 overflow-hidden">
        <ZoomableMap width={WIDTH} height={HEIGHT} dots={dots}>
          <g>
            {countries.map((f) => {
              const d = toPath(f) ?? undefined;
              const country = countryByIso.get(String(f.id));
              if (country?.slug) {
                return (
                  <Link key={String(f.id)} href={`/blog/${country.slug}`} aria-label={`${country.title} travel guide`} draggable={false}>
                    <path
                      d={d}
                      className="fill-emerald-500 dark:fill-emerald-600 stroke-white dark:stroke-slate-900 hover:fill-emerald-700 dark:hover:fill-emerald-400 transition-colors cursor-pointer"
                      strokeWidth={0.5}
                      vectorEffect="non-scaling-stroke"
                    >
                      <title>{country.title}</title>
                    </path>
                  </Link>
                );
              }
              return (
                <path
                  key={String(f.id)}
                  d={d}
                  className="fill-gray-200 dark:fill-slate-700 stroke-white dark:stroke-slate-900"
                  strokeWidth={0.5}
                  vectorEffect="non-scaling-stroke"
                >
                  <title>{f.properties.name}</title>
                </path>
              );
            })}
          </g>
        </ZoomableMap>
      </div>
      <p className="text-center text-xs text-gray-500 dark:text-gray-400 mt-2">
        Scroll or double-click to zoom and drag to move · on touch screens use two fingers · or use the + / − buttons
      </p>

      <div className="flex flex-wrap justify-center gap-4 text-sm text-gray-600 dark:text-gray-300 mt-3">
        <span className="flex items-center gap-2"><span className="inline-block w-4 h-3 rounded-sm bg-emerald-500" /> Country guide</span>
        <span className="flex items-center gap-2"><span className="inline-block w-3 h-3 rounded-full bg-orange-500" /> City / place guide</span>
      </div>

      <section className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {postsByRegion.map(({ region, posts }) => (
          <div key={region}>
            <h2 className="text-xl font-semibold mb-3">{region}</h2>
            <ul className="flex flex-wrap gap-2">
              {posts.map((p) => (
                <li key={p.slug}>
                  <Link
                    href={`/blog/${p.slug}`}
                    className="inline-block px-2 py-1 text-sm rounded border border-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-slate-800"
                  >
                    {p.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>
    </div>
  );
}
