import { Document, siteMetadata } from '@/components/Document'

export default function Layout({ children }: { children: React.ReactNode }) {
  return <Document lang="en">{children}</Document>
}

export const metadata = siteMetadata
