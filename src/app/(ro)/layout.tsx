import type { ReactNode } from 'react'

import { Document } from '@/components/Document'

export { siteMetadata as metadata, viewport } from '@/lib/meta'

export default function Layout({ children }: { children: ReactNode }) {
  return <Document lang="ro">{children}</Document>
}
