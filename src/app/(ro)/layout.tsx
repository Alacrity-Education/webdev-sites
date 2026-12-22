import { Document, siteMetadata } from '@/site/Document'

export const metadata = siteMetadata

export default function Layout({ children }: { children: React.ReactNode }) {
  return <Document lang="ro">{children}</Document>
}
