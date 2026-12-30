import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The breakfast game is a static app in public/games/breakfast. Its relative paths need the full file name.
  async redirects() {
    return [
      { source: "/games/breakfast", destination: "/games/breakfast/index.html", permanent: false },
    ];
  },
  // The family sync server of the breakfast game through this site's own address: used only on networks that block workers.dev.
  // It sits outside the proxy.ts matcher, and the server itself checks who is asking.
  async rewrites() {
    return [
      { source: "/games/breakfast/sync", destination: "https://breakfast-sync.shahartakofisher.workers.dev/" },
    ];
  },
  // connect-src: the family sync server of the breakfast game (breakfast-sync/).
  async headers() {
    return [
      {
        source: "/games/breakfast/:path*",
        headers: [
          {
            key: "Content-Security-Policy",
            value:
              "default-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; connect-src 'self' https://breakfast-sync.shahartakofisher.workers.dev; object-src 'none'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'",
          },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "no-referrer" },
          { key: "X-Robots-Tag", value: "noindex, nofollow" },
        ],
      },
    ];
  },
};

export default nextConfig;
