import { posts } from "@/lib/posts";
import { siteMetadata } from "@/lib/siteMetadata";

// llms.txt (https://llmstxt.org): AI araçları için sitenin markdown özeti.
// posts.ts'ten üretilir, yeni yazı eklendiğinde ayrıca güncellemek gerekmez.
export const dynamic = "force-static";

export function GET() {
  const guides = [...posts]
    .sort((a, b) => a.title.localeCompare(b.title, "en"))
    .map((post) => `- [${post.title} Travel Guide](${siteMetadata.siteUrl}/blog/${post.slug}): ${post.metaDescription}`)
    .join("\n");

  const body = `# ${siteMetadata.author}

> ${siteMetadata.description}

Multi Hats publishes English-language travel guides for countries and cities: popular areas to visit, must-try local foods, typical products and souvenirs, historical sites, and practical tips. Each country guide links to its city guides.

## Travel Guides

${guides}

## About

- [Home](${siteMetadata.siteUrl}/): Latest travel guides
- [Instagram](${siteMetadata.instagram})
- [YouTube](${siteMetadata.youtube})
`;

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
