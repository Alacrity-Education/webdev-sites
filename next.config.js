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
    // Three root layouts (Hungarian, Romanian, English) share no layout for a 404 page,
    // so src/app/global-not-found.tsx is a whole document of its own.
    globalNotFound: true,
    inlineCss: true,
  },
}
