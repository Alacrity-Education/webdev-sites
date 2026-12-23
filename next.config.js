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
  experimental: {
    // Romanian, English and French have a root layout each, so the 404 page is a document of its own.
    globalNotFound: true,
    inlineCss: true,
  },
}
