import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.dirname(fileURLToPath(import.meta.url))

/** Plain static export: no server, no image optimiser. */
export default {
  output: 'export',
  images: { unoptimized: true },
  turbopack: { root },
  outputFileTracingRoot: root,
  reactStrictMode: true,
  experimental: { inlineCss: true, globalNotFound: true },
}
