import React from 'react'
import { Shell } from '@/components/Shell'
import { baseMetadata } from '@/utilities/siteMetadata'

export const metadata = baseMetadata

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <Shell lang="ro">{children}</Shell>
}
