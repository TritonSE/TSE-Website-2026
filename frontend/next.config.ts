import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // App lives in frontend/; pin Turbopack's root here so it stops
  // inferring a workspace root from stray lockfiles elsewhere.
  turbopack: { root: __dirname },
  agentRules: false,
  images: {
    localPatterns: [
      // Default: local images without query strings
      { pathname: "/**", search: "" },
      // Member headshots use ?v=<mtime> so replacements bust Next/browser cache
      { pathname: "/members/**" },
    ],
  },
};

export default nextConfig;
