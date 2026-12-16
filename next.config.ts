import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const withNextIntl = createNextIntlPlugin("./i18n/request.ts");

const nextConfig: NextConfig = {
  outputFileTracingRoot: path.join(__dirname),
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
