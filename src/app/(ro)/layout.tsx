import React from 'react'
import { Document } from '@/site/Document'
import { baseMetadata } from '@/site/routes'

export const metadata = baseMetadata

export default function Layout({ children }: { children: React.ReactNode }) {
  return <Document lang="ro">{children}</Document>
}
