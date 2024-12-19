import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    // Habilitar imágenes locales
    unoptimized: true,
  },
};

export default nextConfig;
