import React from 'react'
import { Document } from '@/components/Document'
import { baseMetadata } from '@/utilities/siteMetadata'

export const metadata = baseMetadata

export default function Layout({ children }: { children: React.ReactNode }) {
  return <Document lang="it">{children}</Document>
}
