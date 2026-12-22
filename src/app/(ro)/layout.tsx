import React from 'react'
import { Document } from '@/components/Document'
import { baseMetadata } from '@/lib/metadata'

export const metadata = baseMetadata

export default function Layout({ children }: { children: React.ReactNode }) {
  return <Document lang="ro">{children}</Document>
}
