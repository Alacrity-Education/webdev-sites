import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.dirname(fileURLToPath(import.meta.url))

export default {
  output: 'export',
  images: { unoptimized: true },
  turbopack: { root },
  outputFileTracingRoot: root,
  reactStrictMode: true,
  experimental: { inlineCss: true },
}
