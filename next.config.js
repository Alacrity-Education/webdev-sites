import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.dirname(fileURLToPath(import.meta.url))

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  images: { unoptimized: true },
  // Several checkouts of this repo sit side by side; pin each build to its own.
  turbopack: { root },
  outputFileTracingRoot: root,
  reactStrictMode: true,
  experimental: {
    // Each language has its own root layout, so the 404 page is a whole document of its own.
    globalNotFound: true,
    inlineCss: true,
  },
  typescript: { ignoreBuildErrors: true },
}

export default nextConfig
