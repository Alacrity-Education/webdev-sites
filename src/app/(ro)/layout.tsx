import React from 'react'
import { Document } from '@/components/Document'
import { baseMetadata } from '@/utilities/siteMetadata'

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <Document lang="ro">{children}</Document>
}

export const metadata = baseMetadata
