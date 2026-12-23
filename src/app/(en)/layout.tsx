import React from 'react'
import { Document } from '@/components/Document'
import { siteMetadata } from '@/utilities/siteMetadata'

export const metadata = siteMetadata

export default function Layout({ children }: { children: React.ReactNode }) {
  return <Document lang="en">{children}</Document>
}
