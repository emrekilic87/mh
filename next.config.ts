import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Metadata stream edilmesin; title/description her istemcide <head> içinde gelsin (SEO araçları için)
  htmlLimitedBots: /.*/,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  // Eski URL'ler kalıcı olarak yeni slug'a yönlendirilir (link ve SEO kaybı olmasın)
  async redirects() {
    return [
      { source: "/blog/discover-turkey", destination: "/blog/discover-turkiye", permanent: true },
    ];
  },
};

export default nextConfig;
