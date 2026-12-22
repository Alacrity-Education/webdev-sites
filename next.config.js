import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.dirname(fileURLToPath(import.meta.url))

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  images: { unoptimized: true },
  turbopack: { root },
  outputFileTracingRoot: root,
  reactStrictMode: true,
  experimental: { inlineCss: true },
  // src/payload-types.ts comes from the template with two known errors; run tsc separately.
  typescript: { ignoreBuildErrors: true },
}

export default nextConfig
