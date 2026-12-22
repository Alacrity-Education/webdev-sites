import React from 'react'
import { baseMetadata } from '@/utilities/siteMetadata'
import { Shell } from '../Shell'

export const metadata = baseMetadata

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <Shell lang="hu">{children}</Shell>
}
