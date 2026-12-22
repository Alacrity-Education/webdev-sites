import { Document, siteMetadata } from '@/components/Document'

export default function Layout({ children }: { children: React.ReactNode }) {
  return <Document lang="ro">{children}</Document>
}

export const metadata = siteMetadata
