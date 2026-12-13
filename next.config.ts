import type { NextConfig } from "next";

const isGitHubPages = process.env.GITHUB_PAGES === "true";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath: isGitHubPages ? "/taloscalc" : "",
  assetPrefix: isGitHubPages ? "/taloscalc/" : "",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
