import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "jouryoku.jp", pathname: "/wp/wp-content/uploads/**" },
      { protocol: "http", hostname: "serve-line-ssd.sakura.ne.jp", pathname: "/jouryoku/wp/wp-content/uploads/**" },
    ],
  },
};

export default nextConfig;
