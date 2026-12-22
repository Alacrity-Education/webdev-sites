import type { ReactNode } from 'react'

import { Document, siteMetadata, siteViewport } from '@/site/document'

export const metadata = siteMetadata
export const viewport = siteViewport

export default function Layout({ children }: { children: ReactNode }) {
  return <Document lang="hu">{children}</Document>
}
