import type { ReactNode } from 'react'
import { Document, siteMetadata } from '@/site/document'

export const metadata = siteMetadata

export default function Layout({ children }: { children: ReactNode }) {
  return <Document lang="en">{children}</Document>
}
