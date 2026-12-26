import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Masque le petit bouton « N » de Next.js en développement
  devIndicators: false,
  // Permet d'ouvrir le serveur de développement depuis un téléphone sur le même Wi-Fi
  allowedDevOrigins: ["192.168.*.*"],
  experimental: {
    // Page 404 commune aux deux langues (chaque langue a sa propre mise en page racine)
    globalNotFound: true,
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
