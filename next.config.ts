import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.rootedfaith.ca" }],
        destination: "https://rootedfaith.ca/:path*",
        permanent: true,
      },
    ];
  },
  experimental: {
    serverActions: {
      // Admin uploads (signed handbooks, invoices) go through server actions.
      bodySizeLimit: "16mb",
      allowedOrigins: [
        "rootedfaith.ca",
        "www.rootedfaith.ca",
        "*.up.railway.app",
      ],
    },
  },
};

export default nextConfig;
