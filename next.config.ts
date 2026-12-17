import path from "node:path";
import type { NextConfig } from "next";

// Exportação estática: o site inteiro é gerado como HTML/CSS/JS e pode ser
// alojado em qualquer servidor (GitHub Pages, Netlify, Vercel, cPanel...).
// Cache Components / Partial Prefetching não são suportados com `output: "export"`.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  // Subcaminho opcional (GitHub Pages): NEXT_PUBLIC_BASE_PATH=/altive-site
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || undefined,
  images: { unoptimized: true },
  turbopack: {
    root: path.join(__dirname),
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
