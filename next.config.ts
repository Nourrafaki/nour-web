import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Masque le petit bouton « N » de Next.js en développement
  devIndicators: false,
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
