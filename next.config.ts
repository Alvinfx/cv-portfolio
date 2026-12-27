import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      {
        source: "/work/promptvault",
        destination: "/work/promptvicinity",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
