import { Document } from '@/components/Document'
import { siteMetadata } from '@/lib/meta'

export default function Layout({ children }: { children: React.ReactNode }) {
  return <Document lang="hu">{children}</Document>
}
export const metadata = siteMetadata
