import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "picsum.photos",
      },
    ],
    localPatterns: [
      {
        pathname: "/S-logo.png",
      },
    ],
  },
};

export default nextConfig;
