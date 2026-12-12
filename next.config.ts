import type { NextConfig } from "next"

/**
 * Static export: `npm run build` writes a plain HTML/CSS/JS site to `out/`,
 * which can be hosted anywhere (GitHub Pages, Netlify, Vercel, S3…).
 *
 * For a GitHub Pages *project* site (https://<user>.github.io/<repo>/),
 * build with NEXT_PUBLIC_BASE_PATH=/<repo>.
 */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || undefined

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  images: { unoptimized: true },
  reactCompiler: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
}

export default nextConfig
