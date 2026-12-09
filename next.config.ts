import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  async redirects() {
    return [
      // removed guide (no payment-method content on the site)
      { source: "/guides/pay-with-usdt-trc20-bep20-erc20", destination: "/guides", permanent: true },
      // Indian AWS (New / Legacy SOR) accounts are no longer offered
      { source: "/credits/aws/indian-new-sor", destination: "/credits/aws", permanent: true },
      { source: "/credits/aws/indian-legacy-sor", destination: "/credits/aws", permanent: true },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
