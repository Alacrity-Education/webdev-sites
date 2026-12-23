import type { ReactNode } from 'react'

import { Document } from '@/components/Document'
import { siteMetadata } from '@/lib/meta'

export const metadata = siteMetadata
export default function Layout({ children }: { children: ReactNode }) {
  return <Document lang="hu">{children}</Document>
}
