import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const withNextIntl = createNextIntlPlugin("./i18n/request.ts");

/**
 * Project media (~1 GB of photos/videos) is not committed to this public repo.
 * `afterFiles` rewrites run only when no file in /public matches (and before the
 * `[locale]/[...rest]` catch-all), so a missing /yliko/* or /Video/* asset is
 * handed to app/media-fallback, which streams it from the live site.
 * Real files always win; set MEDIA_FALLBACK_ORIGIN="" to turn this off.
 */
const MEDIA_DIRS = ["yliko", "Video"];

const nextConfig: NextConfig = {
  outputFileTracingRoot: path.join(__dirname),
  async rewrites() {
    return MEDIA_DIRS.map((dir) => ({
      source: `/${dir}/:path*`,
      destination: `/media-fallback/${dir}/:path*`,
    }));
  },
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.filidisgroup.gr" }],
        destination: "https://filidisgroup.gr/:path*",
        permanent: true,
      },
      {
        source: "/erga/project-upcoming",
        destination: "/erga/project-akadimia-platonos",
        permanent: true,
      },
      {
        source: "/:locale(en|ru)/erga/project-upcoming",
        destination: "/:locale/erga/project-akadimia-platonos",
        permanent: true,
      },
    ];
  },
  images: {
    qualities: [75, 90],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/**",
      },
    ],
  },
};

export default withNextIntl(nextConfig);
