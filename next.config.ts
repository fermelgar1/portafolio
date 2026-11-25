import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // SSG puro: `next build` genera HTML estático en /out para cualquier hosting.
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  poweredByHeader: false,
  // Tailwind genera CSS pequeño: inlinearlo elimina la petición render-blocking.
  experimental: { inlineCss: true },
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
