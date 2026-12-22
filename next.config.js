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
    inlineCss: true,
    // Two root layouts (ro, en): only src/app/global-not-found.tsx reaches out/404.html.
    globalNotFound: true,
  },
}
