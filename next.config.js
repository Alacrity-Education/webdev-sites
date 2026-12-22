import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.dirname(fileURLToPath(import.meta.url))

/** @type {import('next').NextConfig} */
export default {
  output: 'export',
  images: { unoptimized: true },
  // Several checkouts of this repo sit side by side; pin each build to its own.
  turbopack: { root },
  outputFileTracingRoot: root,
  reactStrictMode: true,
  // Romanian and English have their own root layouts, so the 404 page is a whole document of its own.
  experimental: { inlineCss: true, globalNotFound: true },
}
