import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The app is fully prerenderable without Partial Prerendering; keeping the
  // classic model means unknown dynamic routes return a real 404 status.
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
